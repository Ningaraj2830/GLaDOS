"""Profile-based opportunity matching service.

Deterministic matching that compares opportunity requirements against the user's
Personal Knowledge Base. Returns explainable results: eligibility, score,
matching skills, missing skills, reasons, and concerns.
"""

from typing import List, Tuple
from app.models.pkb import Profile, Education, Skill, Preference, Experience
from app.schemas.opportunity import MatchDetail


class MatchingService:
    """Deterministic profile-to-opportunity matching."""

    def __init__(self, db):
        self.db = db

    def match(self, profile_id: str, opportunity) -> MatchDetail:
        """Compute match between a profile and an opportunity."""
        profile = self.db.query(Profile).filter(Profile.id == profile_id).first()
        if not profile:
            return MatchDetail(
                eligible=False,
                score=0.0,
                matching_skills=[],
                missing_skills=[],
                reasons=["Profile not found"],
                concerns=["Profile not found"],
            )

        profile_skills = self._get_profile_skills(profile_id)
        profile_education = self._get_profile_education(profile_id)
        profile_preferences = self.db.query(Preference).filter(
            Preference.profile_id == profile_id
        ).first()

        # Get opportunity skills
        opp_skills = self._get_opportunity_skills(opportunity.id)
        required_skills = [s.skill_name.lower() for s in opp_skills if s.is_required]
        preferred_skills = [s.skill_name.lower() for s in opp_skills if not s.is_required]

        profile_skill_names = set(s.lower() for s in profile_skills)

        # Build lookup: lowercase -> original case for opportunity skills
        opp_skill_original = {}
        for s in opp_skills:
            key = s.skill_name.lower()
            opp_skill_original.setdefault(key, s.skill_name)

        # --- Skill matching ---
        matching_required = [
            opp_skill_original[s] for s in required_skills if s in profile_skill_names
        ]
        missing_required = [
            opp_skill_original[s] for s in required_skills if s not in profile_skill_names
        ]
        matching_preferred = [
            opp_skill_original[s] for s in preferred_skills if s in profile_skill_names
        ]
        matching_all = matching_required + matching_preferred

        # --- Score calculation (deterministic, 0-100) ---
        score_components = {}

        # Required skills coverage (40 points)
        if required_skills:
            req_coverage = len(matching_required) / len(required_skills)
            score_components["required_skills"] = req_coverage * 40
        else:
            score_components["required_skills"] = 40

        # Preferred skills coverage (20 points)
        if preferred_skills:
            pref_coverage = len(matching_preferred) / len(preferred_skills)
            score_components["preferred_skills"] = pref_coverage * 20
        else:
            score_components["preferred_skills"] = 20

        # Education eligibility (15 points)
        edu_score, edu_reasons, edu_concerns = self._check_education(
            opportunity, profile_education
        )
        score_components["education"] = edu_score

        # Location compatibility (10 points)
        loc_score, loc_reasons, loc_concerns = self._check_location(
            opportunity, profile, profile_preferences
        )
        score_components["location"] = loc_score

        # Experience requirements (10 points)
        exp_score, exp_reasons, exp_concerns = self._check_experience(
            opportunity, profile
        )
        score_components["experience"] = exp_score

        # Remote preference match (5 points)
        remote_score, remote_reasons, remote_concerns = self._check_remote(
            opportunity, profile_preferences
        )
        score_components["remote"] = remote_score

        total_score = round(sum(score_components.values()), 2)

        # --- Eligibility determination ---
        eligible, concerns = self._determine_eligibility(
            missing_required, edu_concerns, loc_concerns, exp_concerns, remote_concerns
        )

        # --- Reasons ---
        reasons = []
        if matching_required:
            reasons.append(
                f"Has {len(matching_required)} of {len(required_skills)} required skills"
            )
        if matching_preferred:
            reasons.append(
                f"Has {len(matching_preferred)} preferred skills"
            )
        if edu_reasons:
            reasons.extend(edu_reasons)
        if loc_reasons:
            reasons.extend(loc_reasons)
        if exp_reasons:
            reasons.extend(exp_reasons)
        if remote_reasons:
            reasons.extend(remote_reasons)
        if not reasons:
            reasons.append("No strong positive matches identified")

        all_concerns = []
        if missing_required:
            all_concerns.append(
                f"Missing required skills: {', '.join(missing_required)}"
            )
        all_concerns.extend(edu_concerns)
        all_concerns.extend(loc_concerns)
        all_concerns.extend(exp_concerns)
        all_concerns.extend(remote_concerns)

        return MatchDetail(
            eligible=eligible,
            score=total_score,
            matching_skills=sorted(set(matching_all)),
            missing_skills=sorted(set(missing_required)),
            reasons=reasons,
            concerns=all_concerns,
        )

    # --- Helpers ---

    def _get_profile_skills(self, profile_id: str) -> List[str]:
        skills = self.db.query(Skill).filter(Skill.profile_id == profile_id).all()
        return [s.name for s in skills]

    def _get_profile_education(self, profile_id: str) -> List[Education]:
        return self.db.query(Education).filter(Education.profile_id == profile_id).all()

    def _get_opportunity_skills(self, opportunity_id: str):
        from app.models.opportunity import OpportunitySkill

        return (
            self.db.query(OpportunitySkill)
            .filter(OpportunitySkill.opportunity_id == opportunity_id)
            .all()
        )

    def _check_education(self, opportunity, profile_education) -> Tuple[float, List[str], List[str]]:
        """Check education requirements. Returns (score, reasons, concerns)."""
        score = 15.0
        reasons = []
        concerns = []

        edu_req = (opportunity.education_requirements or "").strip().lower()
        if not edu_req:
            return score, reasons, concerns

        profile_degrees = [e.degree.lower() for e in profile_education if e.degree]
        profile_branches = [e.branch.lower() for e in profile_education if e.branch]

        edu_match = False
        if any(d and d in edu_req for d in profile_degrees):
            edu_match = True
        if any(b and b in edu_req for b in profile_branches):
            edu_match = True

        if edu_match:
            reasons.append("Education requirements appear satisfied")
        else:
            concerns.append(
                f"Education requirement '{opportunity.education_requirements}' "
                "not clearly matched by profile"
            )
            score = 7.5

        return score, reasons, concerns

    def _check_location(self, opportunity, profile, preferences) -> Tuple[float, List[str], List[str]]:
        """Check location compatibility. Returns (score, reasons, concerns)."""
        score = 10.0
        reasons = []
        concerns = []

        opp_location = (opportunity.location or "").strip().lower()
        opp_remote = (opportunity.remote_type or "").strip().lower()

        if not opp_location and not opp_remote:
            return score, reasons, concerns

        # Remote opportunities match remote-only preference
        if opp_remote == "remote":
            if preferences and preferences.remote_only:
                reasons.append("Remote opportunity matches remote-only preference")
            else:
                reasons.append("Remote opportunity available")
            return score, reasons, concerns

        # Location-based matching
        profile_location = (profile.location or "").strip().lower() if profile.location else ""
        pref_locations = []
        if preferences and preferences.preferred_locations:
            pref_locations = [
                l.strip().lower() for l in preferences.preferred_locations.split(",") if l.strip()
            ]

        if opp_location:
            if profile_location and opp_location in profile_location:
                reasons.append(
                    f"Opportunity location matches profile location: {opportunity.location}"
                )
            elif any(opp_location in pl for pl in pref_locations):
                reasons.append(
                    f"Opportunity location matches preferred location: {opportunity.location}"
                )
            else:
                concerns.append(
                    f"Location '{opportunity.location}' not in profile or preferred locations"
                )
                score = 5.0

        return score, reasons, concerns

    def _check_experience(self, opportunity, profile) -> Tuple[float, List[str], List[str]]:
        """Check experience requirements. Returns (score, reasons, concerns)."""
        score = 10.0
        reasons = []
        concerns = []

        exp_req = (opportunity.experience_requirements or "").strip()
        if not exp_req:
            return score, reasons, concerns

        profile_exps = self.db.query(Experience).filter(
            Experience.profile_id == profile.id
        ).all()

        if profile_exps:
            reasons.append(f"Profile has {len(profile_exps)} experience record(s)")
        else:
            concerns.append(
                f"Experience requirement '{exp_req}' but profile has no work experience"
            )
            score = 5.0

        return score, reasons, concerns

    def _check_remote(self, opportunity, preferences) -> Tuple[float, List[str], List[str]]:
        """Check remote preference match. Returns (score, reasons, concerns)."""
        score = 5.0
        reasons = []
        concerns = []

        opp_remote = (opportunity.remote_type or "").strip().lower()
        if not opp_remote:
            return score, reasons, concerns

        if preferences and preferences.remote_only and opp_remote != "remote":
            concerns.append("Opportunity is not remote but user prefers remote-only")
            score = 2.5
        else:
            reasons.append(f"Remote type: {opp_remote}")

        return score, reasons, concerns

    def _determine_eligibility(
        self,
        missing_required: List[str],
        edu_concerns: List[str],
        location_concerns: List[str],
        exp_concerns: List[str],
        remote_concerns: List[str],
    ) -> Tuple[bool, List[str]]:
        """Determine eligibility status.

        Missing required skills makes the opportunity ineligible.
        Other concerns reduce the score but do not make it ineligible.
        """
        if missing_required:
            return False, []
        return True, []

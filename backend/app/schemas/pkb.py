from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, ConfigDict, Field


class BaseSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)


# --- Education ---

class EducationBase(BaseSchema):
    institution: str
    degree: str
    branch: Optional[str] = None
    graduation_year: Optional[int] = None
    cgpa: Optional[str] = None


class EducationCreate(EducationBase):
    pass


class EducationUpdate(EducationBase):
    institution: Optional[str] = None
    degree: Optional[str] = None


class EducationResponse(EducationBase):
    id: str
    profile_id: str
    created_at: datetime
    updated_at: datetime


# --- Skill ---

class SkillBase(BaseSchema):
    name: str
    category: Optional[str] = None
    proficiency_level: Optional[str] = None
    years_of_experience: Optional[int] = None


class SkillCreate(SkillBase):
    pass


class SkillUpdate(SkillBase):
    name: Optional[str] = None


class SkillResponse(SkillBase):
    id: str
    profile_id: str
    created_at: datetime
    updated_at: datetime


# --- Project ---

class ProjectBase(BaseSchema):
    title: str
    description: Optional[str] = None
    technologies: Optional[str] = None
    url: Optional[str] = None
    github_url: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(ProjectBase):
    title: Optional[str] = None


class ProjectResponse(ProjectBase):
    id: str
    profile_id: str
    created_at: datetime
    updated_at: datetime


# --- Experience ---

class ExperienceBase(BaseSchema):
    company: str
    role: str
    location: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    description: Optional[str] = None


class ExperienceCreate(ExperienceBase):
    pass


class ExperienceUpdate(ExperienceBase):
    company: Optional[str] = None
    role: Optional[str] = None


class ExperienceResponse(ExperienceBase):
    id: str
    profile_id: str
    created_at: datetime
    updated_at: datetime


# --- Achievement ---

class AchievementBase(BaseSchema):
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    date: Optional[str] = None
    url: Optional[str] = None


class AchievementCreate(AchievementBase):
    pass


class AchievementUpdate(AchievementBase):
    title: Optional[str] = None


class AchievementResponse(AchievementBase):
    id: str
    profile_id: str
    created_at: datetime
    updated_at: datetime


# --- Certification ---

class CertificationBase(BaseSchema):
    name: str
    issuer: Optional[str] = None
    issue_date: Optional[str] = None
    expiry_date: Optional[str] = None
    credential_id: Optional[str] = None
    credential_url: Optional[str] = None


class CertificationCreate(CertificationBase):
    pass


class CertificationUpdate(CertificationBase):
    name: Optional[str] = None


class CertificationResponse(CertificationBase):
    id: str
    profile_id: str
    created_at: datetime
    updated_at: datetime


# --- Preference ---

class PreferenceBase(BaseSchema):
    preferred_roles: Optional[str] = None
    preferred_locations: Optional[str] = None
    remote_only: bool = False
    min_stipend: Optional[str] = None
    preferred_industries: Optional[str] = None
    career_objectives: Optional[str] = None


class PreferenceCreate(PreferenceBase):
    pass


class PreferenceUpdate(PreferenceBase):
    pass


class PreferenceResponse(PreferenceBase):
    id: str
    profile_id: str
    created_at: datetime
    updated_at: datetime


# --- Profile ---

class ProfileBase(BaseSchema):
    full_name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None
    portfolio: Optional[str] = None
    summary: Optional[str] = None


class ProfileCreate(ProfileBase):
    pass


class ProfileUpdate(ProfileBase):
    pass


class ProfileResponse(ProfileBase):
    id: str
    created_at: datetime
    updated_at: datetime


class ProfileDetailResponse(ProfileResponse):
    educations: List[EducationResponse] = []
    skills: List[SkillResponse] = []
    projects: List[ProjectResponse] = []
    experiences: List[ExperienceResponse] = []
    achievements: List[AchievementResponse] = []
    certifications: List[CertificationResponse] = []
    preferences: Optional[PreferenceResponse] = None

import uuid
import hashlib
from typing import List, Optional, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_, func

from app.db.base import Base

ModelType = Base


def _generate_id() -> str:
    return str(uuid.uuid4())


def _content_hash(title: str, organization: str, description: Optional[str]) -> str:
    """Generate a stable hash for content-based deduplication."""
    combined = f"{title.strip().lower()}|{organization.strip().lower()}|{(description or '').strip().lower()}"
    return hashlib.sha256(combined.encode("utf-8")).hexdigest()


def _parse_skills(skills_str: Optional[str]) -> List[str]:
    if not skills_str:
        return []
    return [s.strip() for s in skills_str.split(",") if s.strip()]


def create_opportunity(
    db: Session,
    *,
    obj_in: dict,
    check_duplicate: bool = True,
) -> Tuple[Optional[ModelType], bool, Optional[str]]:
    """Create an opportunity with deduplication.

    Returns: (opportunity, created, duplicate_of_id_or_None)
    """
    from app.models.opportunity import Opportunity, OpportunitySkill

    if check_duplicate:
        app_url = obj_in.get("application_url")
        if app_url:
            existing = (
                db.query(Opportunity)
                .filter(Opportunity.application_url == app_url)
                .first()
            )
            if existing:
                return None, False, existing.id

        chash = _content_hash(
            obj_in.get("title", ""),
            obj_in.get("organization", ""),
            obj_in.get("description"),
        )
        existing = (
            db.query(Opportunity)
            .filter(Opportunity.title == obj_in.get("title"))
            .filter(Opportunity.organization == obj_in.get("organization"))
            .first()
        )
        if existing:
            return None, False, existing.id

    opp_id = obj_in.get("id") or _generate_id()
    skills_list = obj_in.pop("skills_list", None) or _parse_skills(obj_in.get("required_skills"))
    preferred_skills_list = obj_in.pop("preferred_skills_list", None) or _parse_skills(
        obj_in.get("preferred_skills")
    )

    db_obj = Opportunity(
        id=opp_id,
        title=obj_in.get("title"),
        organization=obj_in.get("organization"),
        description=obj_in.get("description"),
        category=obj_in.get("category"),
        opportunity_type=obj_in.get("opportunity_type"),
        required_skills=obj_in.get("required_skills"),
        preferred_skills=obj_in.get("preferred_skills"),
        eligibility_criteria=obj_in.get("eligibility_criteria"),
        location=obj_in.get("location"),
        remote_type=obj_in.get("remote_type"),
        stipend_salary=obj_in.get("stipend_salary"),
        application_url=obj_in.get("application_url"),
        source_name=obj_in.get("source_name"),
        publication_date=obj_in.get("publication_date"),
        application_deadline=obj_in.get("application_deadline"),
        experience_requirements=obj_in.get("experience_requirements"),
        education_requirements=obj_in.get("education_requirements"),
        is_active=obj_in.get("is_active", True),
    )
    db.add(db_obj)
    db.flush()

    # Link required skills
    for skill_name in skills_list:
        db.add(
            OpportunitySkill(
                id=_generate_id(),
                opportunity_id=opp_id,
                skill_name=skill_name,
                is_required=True,
            )
        )
    # Link preferred skills
    for skill_name in preferred_skills_list:
        db.add(
            OpportunitySkill(
                id=_generate_id(),
                opportunity_id=opp_id,
                skill_name=skill_name,
                is_required=False,
            )
        )

    db.commit()
    db.refresh(db_obj)
    return db_obj, True, None


def get_opportunity(db: Session, id: str) -> Optional[ModelType]:
    from app.models.opportunity import Opportunity

    return db.query(Opportunity).filter(Opportunity.id == id).first()


def get_multi(
    db: Session,
    *,
    skip: int = 0,
    limit: int = 100,
    filters: Optional[dict] = None,
    sort_by: str = "created_at",
    sort_order: str = "desc",
) -> Tuple[List[ModelType], int]:
    from app.models.opportunity import Opportunity

    query = db.query(Opportunity)

    if filters:
        for key, value in filters.items():
            if value is None:
                continue
            if key == "q":
                search = f"%{value}%"
                query = query.filter(
                    or_(
                        Opportunity.title.ilike(search),
                        Opportunity.organization.ilike(search),
                        Opportunity.description.ilike(search),
                        Opportunity.location.ilike(search),
                    )
                )
                continue
            col = getattr(Opportunity, key, None)
            if col is None:
                continue
            if key == "is_active":
                query = query.filter(col == value)
            else:
                query = query.filter(col == value)

    total = query.count()

    col = getattr(Opportunity, sort_by, Opportunity.created_at)
    if sort_order == "asc":
        query = query.order_by(col.asc())
    else:
        query = query.order_by(col.desc())

    items = query.offset(skip).limit(limit).all()
    return items, total


def update_opportunity(
    db: Session, *, db_obj: ModelType, obj_in: dict
) -> ModelType:
    from app.models.opportunity import Opportunity, OpportunitySkill

    for field in obj_in:
        if field in ("skills_list", "preferred_skills_list"):
            continue
        if hasattr(db_obj, field):
            setattr(db_obj, field, obj_in[field])

    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj


def remove_opportunity(db: Session, *, id: str) -> Optional[ModelType]:
    from app.models.opportunity import Opportunity

    obj = db.query(Opportunity).filter(Opportunity.id == id).first()
    if obj:
        db.delete(obj)
        db.commit()
    return obj


def get_opportunity_skills(
    db: Session, opportunity_id: str
) -> List:
    from app.models.opportunity import OpportunitySkill

    return (
        db.query(OpportunitySkill)
        .filter(OpportunitySkill.opportunity_id == opportunity_id)
        .all()
    )

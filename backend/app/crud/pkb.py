import uuid
from typing import List, Optional, Type, TypeVar
from sqlalchemy.orm import Session
from sqlalchemy import select

from app.db.base import Base

ModelType = TypeVar("ModelType", bound=Base)


class CRUDBase:
    def __init__(self, model: Type[ModelType]):
        self.model = model

    def get(self, db: Session, id: str) -> Optional[ModelType]:
        return db.get(self.model, id)

    def get_multi(self, db: Session, *, skip: int = 0, limit: int = 100) -> List[ModelType]:
        return db.query(self.model).offset(skip).limit(limit).all()

    def create(self, db: Session, *, obj_in: dict) -> ModelType:
        if "id" not in obj_in or not obj_in["id"]:
            obj_in["id"] = str(uuid.uuid4())
        db_obj = self.model(**obj_in)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def update(self, db: Session, *, db_obj: ModelType, obj_in: dict) -> ModelType:
        for field in obj_in:
            if hasattr(db_obj, field):
                setattr(db_obj, field, obj_in[field])
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def remove(self, db: Session, *, id: str) -> Optional[ModelType]:
        obj = db.get(self.model, id)
        if obj:
            db.delete(obj)
            db.commit()
        return obj


from app.models.pkb import (
    Profile,
    Education,
    Skill,
    Project,
    Experience,
    Achievement,
    Certification,
    Preference,
)


class CRUDProfile(CRUDBase):
    def get_by_email(self, db: Session, email: str) -> Optional[Profile]:
        return db.query(Profile).filter(Profile.email == email).first()


class CRUDEducation(CRUDBase):
    def get_by_profile(self, db: Session, profile_id: str) -> List[Education]:
        return db.query(Education).filter(Education.profile_id == profile_id).all()


class CRUDSkill(CRUDBase):
    def get_by_profile(self, db: Session, profile_id: str) -> List[Skill]:
        return db.query(Skill).filter(Skill.profile_id == profile_id).all()


class CRUDProject(CRUDBase):
    def get_by_profile(self, db: Session, profile_id: str) -> List[Project]:
        return db.query(Project).filter(Project.profile_id == profile_id).all()


class CRUDExperience(CRUDBase):
    def get_by_profile(self, db: Session, profile_id: str) -> List[Experience]:
        return db.query(Experience).filter(Experience.profile_id == profile_id).all()


class CRUDAchievement(CRUDBase):
    def get_by_profile(self, db: Session, profile_id: str) -> List[Achievement]:
        return db.query(Achievement).filter(Achievement.profile_id == profile_id).all()


class CRUDCertification(CRUDBase):
    def get_by_profile(self, db: Session, profile_id: str) -> List[Certification]:
        return db.query(Certification).filter(Certification.profile_id == profile_id).all()


class CRUDPreference(CRUDBase):
    def get_by_profile(self, db: Session, profile_id: str) -> Optional[Preference]:
        return db.query(Preference).filter(Preference.profile_id == profile_id).first()


profile = CRUDProfile(Profile)
education = CRUDEducation(Education)
skill = CRUDSkill(Skill)
project = CRUDProject(Project)
experience = CRUDExperience(Experience)
achievement = CRUDAchievement(Achievement)
certification = CRUDCertification(Certification)
preference = CRUDPreference(Preference)

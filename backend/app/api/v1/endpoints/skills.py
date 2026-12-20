from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import pkb as crud
from app.schemas import pkb as schemas

router = APIRouter()


@router.post("/", response_model=schemas.SkillResponse)
def create_skill(
    *,
    db: Session = Depends(get_db),
    skill_in: schemas.SkillCreate,
    profile_id: str,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    obj_in = skill_in.model_dump()
    obj_in["profile_id"] = profile_id
    return crud.skill.create(db, obj_in=obj_in)


@router.get("/profile/{profile_id}", response_model=List[schemas.SkillResponse])
def read_skills_by_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    return crud.skill.get_by_profile(db, profile_id=profile_id)


@router.get("/{skill_id}", response_model=schemas.SkillResponse)
def read_skill(
    skill_id: str,
    db: Session = Depends(get_db),
):
    db_skill = crud.skill.get(db, id=skill_id)
    if not db_skill:
        raise HTTPException(status_code=404, detail="Skill record not found")
    return db_skill


@router.put("/{skill_id}", response_model=schemas.SkillResponse)
def update_skill(
    *,
    db: Session = Depends(get_db),
    skill_id: str,
    skill_in: schemas.SkillUpdate,
):
    db_skill = crud.skill.get(db, id=skill_id)
    if not db_skill:
        raise HTTPException(status_code=404, detail="Skill record not found")
    return crud.skill.update(db, db_obj=db_skill, obj_in=skill_in.model_dump(exclude_unset=True))


@router.delete("/{skill_id}", response_model=schemas.SkillResponse)
def delete_skill(
    *,
    db: Session = Depends(get_db),
    skill_id: str,
):
    db_skill = crud.skill.get(db, id=skill_id)
    if not db_skill:
        raise HTTPException(status_code=404, detail="Skill record not found")
    return crud.skill.remove(db, id=skill_id)

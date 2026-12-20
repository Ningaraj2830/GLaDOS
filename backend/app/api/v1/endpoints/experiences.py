from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import pkb as crud
from app.schemas import pkb as schemas

router = APIRouter()


@router.post("/", response_model=schemas.ExperienceResponse)
def create_experience(
    *,
    db: Session = Depends(get_db),
    experience_in: schemas.ExperienceCreate,
    profile_id: str,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    obj_in = experience_in.model_dump()
    obj_in["profile_id"] = profile_id
    return crud.experience.create(db, obj_in=obj_in)


@router.get("/profile/{profile_id}", response_model=List[schemas.ExperienceResponse])
def read_experiences_by_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    return crud.experience.get_by_profile(db, profile_id=profile_id)


@router.get("/{experience_id}", response_model=schemas.ExperienceResponse)
def read_experience(
    experience_id: str,
    db: Session = Depends(get_db),
):
    db_exp = crud.experience.get(db, id=experience_id)
    if not db_exp:
        raise HTTPException(status_code=404, detail="Experience record not found")
    return db_exp


@router.put("/{experience_id}", response_model=schemas.ExperienceResponse)
def update_experience(
    *,
    db: Session = Depends(get_db),
    experience_id: str,
    experience_in: schemas.ExperienceUpdate,
):
    db_exp = crud.experience.get(db, id=experience_id)
    if not db_exp:
        raise HTTPException(status_code=404, detail="Experience record not found")
    return crud.experience.update(db, db_obj=db_exp, obj_in=experience_in.model_dump(exclude_unset=True))


@router.delete("/{experience_id}", response_model=schemas.ExperienceResponse)
def delete_experience(
    *,
    db: Session = Depends(get_db),
    experience_id: str,
):
    db_exp = crud.experience.get(db, id=experience_id)
    if not db_exp:
        raise HTTPException(status_code=404, detail="Experience record not found")
    return crud.experience.remove(db, id=experience_id)

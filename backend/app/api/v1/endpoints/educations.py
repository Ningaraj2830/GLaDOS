from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import pkb as crud
from app.schemas import pkb as schemas

router = APIRouter()


@router.post("/", response_model=schemas.EducationResponse)
def create_education(
    *,
    db: Session = Depends(get_db),
    education_in: schemas.EducationCreate,
    profile_id: str,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    obj_in = education_in.model_dump()
    obj_in["profile_id"] = profile_id
    return crud.education.create(db, obj_in=obj_in)


@router.get("/profile/{profile_id}", response_model=List[schemas.EducationResponse])
def read_educations_by_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    return crud.education.get_by_profile(db, profile_id=profile_id)


@router.get("/{education_id}", response_model=schemas.EducationResponse)
def read_education(
    education_id: str,
    db: Session = Depends(get_db),
):
    db_edu = crud.education.get(db, id=education_id)
    if not db_edu:
        raise HTTPException(status_code=404, detail="Education record not found")
    return db_edu


@router.put("/{education_id}", response_model=schemas.EducationResponse)
def update_education(
    *,
    db: Session = Depends(get_db),
    education_id: str,
    education_in: schemas.EducationUpdate,
):
    db_edu = crud.education.get(db, id=education_id)
    if not db_edu:
        raise HTTPException(status_code=404, detail="Education record not found")
    return crud.education.update(db, db_obj=db_edu, obj_in=education_in.model_dump(exclude_unset=True))


@router.delete("/{education_id}", response_model=schemas.EducationResponse)
def delete_education(
    *,
    db: Session = Depends(get_db),
    education_id: str,
):
    db_edu = crud.education.get(db, id=education_id)
    if not db_edu:
        raise HTTPException(status_code=404, detail="Education record not found")
    return crud.education.remove(db, id=education_id)

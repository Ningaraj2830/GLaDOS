from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import pkb as crud
from app.schemas import pkb as schemas

router = APIRouter()


@router.post("/", response_model=schemas.ProfileResponse)
def create_profile(
    *,
    db: Session = Depends(get_db),
    profile_in: schemas.ProfileCreate,
):
    if profile_in.email:
        db_profile = crud.profile.get_by_email(db, email=profile_in.email)
        if db_profile:
            raise HTTPException(
                status_code=400,
                detail="A profile with this email already exists.",
            )
    return crud.profile.create(db, obj_in=profile_in.model_dump())


@router.get("/", response_model=List[schemas.ProfileResponse])
def read_profiles(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
):
    return crud.profile.get_multi(db, skip=skip, limit=limit)


@router.get("/{profile_id}", response_model=schemas.ProfileDetailResponse)
def read_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return db_profile


@router.put("/{profile_id}", response_model=schemas.ProfileResponse)
def update_profile(
    *,
    db: Session = Depends(get_db),
    profile_id: str,
    profile_in: schemas.ProfileUpdate,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return crud.profile.update(db, db_obj=db_profile, obj_in=profile_in.model_dump(exclude_unset=True))


@router.delete("/{profile_id}", response_model=schemas.ProfileResponse)
def delete_profile(
    *,
    db: Session = Depends(get_db),
    profile_id: str,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return crud.profile.remove(db, id=profile_id)

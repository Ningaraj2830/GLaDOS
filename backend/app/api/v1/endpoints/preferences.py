from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import pkb as crud
from app.schemas import pkb as schemas

router = APIRouter()


@router.post("/", response_model=schemas.PreferenceResponse)
def create_preference(
    *,
    db: Session = Depends(get_db),
    preference_in: schemas.PreferenceCreate,
    profile_id: str,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    db_pref = crud.preference.get_by_profile(db, profile_id=profile_id)
    if db_pref:
        raise HTTPException(status_code=400, detail="Preferences already exist for this profile")

    obj_in = preference_in.model_dump()
    obj_in["profile_id"] = profile_id
    return crud.preference.create(db, obj_in=obj_in)


@router.get("/profile/{profile_id}", response_model=schemas.PreferenceResponse)
def read_preference_by_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    db_pref = crud.preference.get_by_profile(db, profile_id=profile_id)
    if not db_pref:
        raise HTTPException(status_code=404, detail="Preferences not found for this profile")
    return db_pref


@router.put("/{preference_id}", response_model=schemas.PreferenceResponse)
def update_preference(
    *,
    db: Session = Depends(get_db),
    preference_id: str,
    preference_in: schemas.PreferenceUpdate,
):
    db_pref = crud.preference.get(db, id=preference_id)
    if not db_pref:
        raise HTTPException(status_code=404, detail="Preference record not found")
    return crud.preference.update(db, db_obj=db_pref, obj_in=preference_in.model_dump(exclude_unset=True))


@router.delete("/{preference_id}", response_model=schemas.PreferenceResponse)
def delete_preference(
    *,
    db: Session = Depends(get_db),
    preference_id: str,
):
    db_pref = crud.preference.get(db, id=preference_id)
    if not db_pref:
        raise HTTPException(status_code=404, detail="Preference record not found")
    return crud.preference.remove(db, id=preference_id)

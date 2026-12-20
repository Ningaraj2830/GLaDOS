from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import pkb as crud
from app.schemas import pkb as schemas

router = APIRouter()


@router.post("/", response_model=schemas.AchievementResponse)
def create_achievement(
    *,
    db: Session = Depends(get_db),
    achievement_in: schemas.AchievementCreate,
    profile_id: str,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    obj_in = achievement_in.model_dump()
    obj_in["profile_id"] = profile_id
    return crud.achievement.create(db, obj_in=obj_in)


@router.get("/profile/{profile_id}", response_model=List[schemas.AchievementResponse])
def read_achievements_by_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    return crud.achievement.get_by_profile(db, profile_id=profile_id)


@router.get("/{achievement_id}", response_model=schemas.AchievementResponse)
def read_achievement(
    achievement_id: str,
    db: Session = Depends(get_db),
):
    db_ach = crud.achievement.get(db, id=achievement_id)
    if not db_ach:
        raise HTTPException(status_code=404, detail="Achievement record not found")
    return db_ach


@router.put("/{achievement_id}", response_model=schemas.AchievementResponse)
def update_achievement(
    *,
    db: Session = Depends(get_db),
    achievement_id: str,
    achievement_in: schemas.AchievementUpdate,
):
    db_ach = crud.achievement.get(db, id=achievement_id)
    if not db_ach:
        raise HTTPException(status_code=404, detail="Achievement record not found")
    return crud.achievement.update(db, db_obj=db_ach, obj_in=achievement_in.model_dump(exclude_unset=True))


@router.delete("/{achievement_id}", response_model=schemas.AchievementResponse)
def delete_achievement(
    *,
    db: Session = Depends(get_db),
    achievement_id: str,
):
    db_ach = crud.achievement.get(db, id=achievement_id)
    if not db_ach:
        raise HTTPException(status_code=404, detail="Achievement record not found")
    return crud.achievement.remove(db, id=achievement_id)

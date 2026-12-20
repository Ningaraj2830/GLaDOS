from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import pkb as crud
from app.schemas import pkb as schemas

router = APIRouter()


@router.post("/", response_model=schemas.ProjectResponse)
def create_project(
    *,
    db: Session = Depends(get_db),
    project_in: schemas.ProjectCreate,
    profile_id: str,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    obj_in = project_in.model_dump()
    obj_in["profile_id"] = profile_id
    return crud.project.create(db, obj_in=obj_in)


@router.get("/profile/{profile_id}", response_model=List[schemas.ProjectResponse])
def read_projects_by_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    return crud.project.get_by_profile(db, profile_id=profile_id)


@router.get("/{project_id}", response_model=schemas.ProjectResponse)
def read_project(
    project_id: str,
    db: Session = Depends(get_db),
):
    db_project = crud.project.get(db, id=project_id)
    if not db_project:
        raise HTTPException(status_code=404, detail="Project record not found")
    return db_project


@router.put("/{project_id}", response_model=schemas.ProjectResponse)
def update_project(
    *,
    db: Session = Depends(get_db),
    project_id: str,
    project_in: schemas.ProjectUpdate,
):
    db_project = crud.project.get(db, id=project_id)
    if not db_project:
        raise HTTPException(status_code=404, detail="Project record not found")
    return crud.project.update(db, db_obj=db_project, obj_in=project_in.model_dump(exclude_unset=True))


@router.delete("/{project_id}", response_model=schemas.ProjectResponse)
def delete_project(
    *,
    db: Session = Depends(get_db),
    project_id: str,
):
    db_project = crud.project.get(db, id=project_id)
    if not db_project:
        raise HTTPException(status_code=404, detail="Project record not found")
    return crud.project.remove(db, id=project_id)

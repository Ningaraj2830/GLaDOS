from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import pkb as crud
from app.schemas import pkb as schemas

router = APIRouter()


@router.post("/", response_model=schemas.CertificationResponse)
def create_certification(
    *,
    db: Session = Depends(get_db),
    certification_in: schemas.CertificationCreate,
    profile_id: str,
):
    db_profile = crud.profile.get(db, id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    obj_in = certification_in.model_dump()
    obj_in["profile_id"] = profile_id
    return crud.certification.create(db, obj_in=obj_in)


@router.get("/profile/{profile_id}", response_model=List[schemas.CertificationResponse])
def read_certifications_by_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    return crud.certification.get_by_profile(db, profile_id=profile_id)


@router.get("/{certification_id}", response_model=schemas.CertificationResponse)
def read_certification(
    certification_id: str,
    db: Session = Depends(get_db),
):
    db_cert = crud.certification.get(db, id=certification_id)
    if not db_cert:
        raise HTTPException(status_code=404, detail="Certification record not found")
    return db_cert


@router.put("/{certification_id}", response_model=schemas.CertificationResponse)
def update_certification(
    *,
    db: Session = Depends(get_db),
    certification_id: str,
    certification_in: schemas.CertificationUpdate,
):
    db_cert = crud.certification.get(db, id=certification_id)
    if not db_cert:
        raise HTTPException(status_code=404, detail="Certification record not found")
    return crud.certification.update(db, db_obj=db_cert, obj_in=certification_in.model_dump(exclude_unset=True))


@router.delete("/{certification_id}", response_model=schemas.CertificationResponse)
def delete_certification(
    *,
    db: Session = Depends(get_db),
    certification_id: str,
):
    db_cert = crud.certification.get(db, id=certification_id)
    if not db_cert:
        raise HTTPException(status_code=404, detail="Certification record not found")
    return crud.certification.remove(db, id=certification_id)

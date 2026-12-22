from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.crud import opportunity as crud_opp
from app.schemas import opportunity as schemas
from app.matching.service import MatchingService
from app.ai.service import ai_manager

router = APIRouter()


# --- CRUD ---

# --- Search (must be before /{opportunity_id} route) ---

@router.get("/search", response_model=schemas.OpportunityPaginatedResponse)
def search_opportunities(
    db: Session = Depends(get_db),
    q: str = Query(..., description="Search query"),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
):
    """Full-text search across opportunity title, organization, description, location."""
    filters = {"q": q}
    items, total = crud_opp.get_multi(
        db, skip=skip, limit=limit, filters=filters
    )
    return {
        "items": items,
        "total": total,
        "skip": skip,
        "limit": limit,
    }


@router.post("/", response_model=schemas.OpportunityResponse)
def create_opportunity(
    *,
    db: Session = Depends(get_db),
    opportunity_in: schemas.OpportunityCreate,
):
    """Create a new opportunity with deduplication."""
    obj_in = opportunity_in.model_dump()
    # Extract skill lists before passing to CRUD
    skills_list = obj_in.pop("skills_list", None)
    preferred_skills_list = obj_in.pop("preferred_skills_list", None)
    if skills_list:
        obj_in["skills_list"] = skills_list
    if preferred_skills_list:
        obj_in["preferred_skills_list"] = preferred_skills_list

    db_obj, created, duplicate_of = crud_opp.create_opportunity(
        db, obj_in=obj_in, check_duplicate=True
    )
    if not created:
        raise HTTPException(
            status_code=409,
            detail=f"Duplicate opportunity already exists (id: {duplicate_of})",
        )
    return db_obj


@router.get("/", response_model=schemas.OpportunityPaginatedResponse)
def read_opportunities(
    db: Session = Depends(get_db),
    q: Optional[str] = Query(None, description="Search query"),
    category: Optional[str] = Query(None),
    opportunity_type: Optional[str] = Query(None),
    location: Optional[str] = Query(None),
    remote_type: Optional[str] = Query(None),
    source_name: Optional[str] = Query(None),
    is_active: Optional[bool] = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    sort_by: str = Query("created_at"),
    sort_order: str = Query("desc"),
):
    """List opportunities with search, filtering, pagination, and sorting."""
    filters = {
        "q": q,
        "category": category,
        "opportunity_type": opportunity_type,
        "location": location,
        "remote_type": remote_type,
        "source_name": source_name,
        "is_active": is_active,
    }
    items, total = crud_opp.get_multi(
        db,
        skip=skip,
        limit=limit,
        filters=filters,
        sort_by=sort_by,
        sort_order=sort_order,
    )
    return {
        "items": items,
        "total": total,
        "skip": skip,
        "limit": limit,
    }


@router.get("/{opportunity_id}", response_model=schemas.OpportunityDetailResponse)
def read_opportunity(
    opportunity_id: str,
    db: Session = Depends(get_db),
):
    """Get a single opportunity by ID, including linked skills."""
    db_obj = crud_opp.get_opportunity(db, id=opportunity_id)
    if not db_obj:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return db_obj


@router.put("/{opportunity_id}", response_model=schemas.OpportunityResponse)
def update_opportunity(
    *,
    db: Session = Depends(get_db),
    opportunity_id: str,
    opportunity_in: schemas.OpportunityUpdate,
):
    """Update an existing opportunity."""
    db_obj = crud_opp.get_opportunity(db, id=opportunity_id)
    if not db_obj:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    obj_in = opportunity_in.model_dump(exclude_unset=True)
    return crud_opp.update_opportunity(db, db_obj=db_obj, obj_in=obj_in)


@router.delete("/{opportunity_id}", response_model=schemas.OpportunityResponse)
def delete_opportunity(
    *,
    db: Session = Depends(get_db),
    opportunity_id: str,
):
    """Delete an opportunity."""
    db_obj = crud_opp.get_opportunity(db, id=opportunity_id)
    if not db_obj:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return crud_opp.remove_opportunity(db, id=opportunity_id)


# --- Discovery ---

@router.post("/discover", response_model=schemas.DiscoveryResult)
def discover_opportunities(
    db: Session = Depends(get_db),
):
    """Discover opportunities from all configured providers.

    Does not launch uncontrolled network operations. Providers that fail are
    skipped gracefully.
    """
    from app.discovery.service import DiscoveryService
    from app.discovery.base import SampleDataProvider

    providers = [SampleDataProvider()]
    service = DiscoveryService(providers)

    fetched = service.fetch_all()

    added = 0
    skipped = 0
    errors: List[str] = []

    for opp in fetched:
        try:
            obj_in = dict(opp)
            _, created, duplicate_of = crud_opp.create_opportunity(
                db, obj_in=obj_in, check_duplicate=True
            )
            if created:
                added += 1
            else:
                skipped += 1
        except Exception as exc:
            errors.append(str(exc))

    return schemas.DiscoveryResult(
        provider="sample",
        opportunities_found=len(fetched),
        opportunities_added=added,
        opportunities_skipped=skipped,
        errors=errors,
    )


# --- Matching ---

@router.get("/matches/{profile_id}", response_model=List[schemas.OpportunityMatchResponse])
def match_opportunities_for_profile(
    profile_id: str,
    db: Session = Depends(get_db),
):
    """Match all active opportunities against a profile."""
    from app.models.opportunity import Opportunity

    opportunities = (
        db.query(Opportunity).filter(Opportunity.is_active == True).all()  # noqa: E712
    )

    matcher = MatchingService(db)
    results = []
    for opp in opportunities:
        match_detail = matcher.match(profile_id, opp)
        results.append(
            schemas.OpportunityMatchResponse(
                opportunity_id=opp.id,
                profile_id=profile_id,
                match=match_detail,
            )
        )

    # Sort by score descending
    results.sort(key=lambda r: r.match.score, reverse=True)
    return results


@router.get("/{opportunity_id}/match/{profile_id}", response_model=schemas.OpportunityMatchResponse)
def match_opportunity_for_profile(
    opportunity_id: str,
    profile_id: str,
    db: Session = Depends(get_db),
):
    """Match a single opportunity against a profile."""
    from app.models.opportunity import Opportunity

    opp = crud_opp.get_opportunity(db, id=opportunity_id)
    if not opp:
        raise HTTPException(status_code=404, detail="Opportunity not found")

    matcher = MatchingService(db)
    match_detail = matcher.match(profile_id, opp)

    return schemas.OpportunityMatchResponse(
        opportunity_id=opp.id,
        profile_id=profile_id,
        match=match_detail,
    )

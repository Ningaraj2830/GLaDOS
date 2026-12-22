from fastapi import APIRouter

from app.api.v1.endpoints import (
    profiles,
    educations,
    skills,
    projects,
    experiences,
    achievements,
    certifications,
    preferences,
    opportunities,
)

api_router = APIRouter()

api_router.include_router(profiles.router, prefix="/profiles", tags=["profiles"])
api_router.include_router(educations.router, prefix="/educations", tags=["educations"])
api_router.include_router(skills.router, prefix="/skills", tags=["skills"])
api_router.include_router(projects.router, prefix="/projects", tags=["projects"])
api_router.include_router(experiences.router, prefix="/experiences", tags=["experiences"])
api_router.include_router(achievements.router, prefix="/achievements", tags=["achievements"])
api_router.include_router(certifications.router, prefix="/certifications", tags=["certifications"])
api_router.include_router(preferences.router, prefix="/preferences", tags=["preferences"])
api_router.include_router(opportunities.router, prefix="/opportunities", tags=["opportunities"])

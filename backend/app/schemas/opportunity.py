from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, ConfigDict, Field, HttpUrl, field_validator


class BaseSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)


# --- Opportunity ---

class OpportunityBase(BaseSchema):
    title: str = Field(..., min_length=1, max_length=200)
    organization: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = None
    category: Optional[str] = Field(None, max_length=100)
    opportunity_type: Optional[str] = Field(None, max_length=100)
    required_skills: Optional[str] = Field(None, max_length=1000)
    preferred_skills: Optional[str] = Field(None, max_length=1000)
    eligibility_criteria: Optional[str] = None
    location: Optional[str] = Field(None, max_length=200)
    remote_type: Optional[str] = Field(None, max_length=50)
    stipend_salary: Optional[str] = Field(None, max_length=200)
    application_url: Optional[str] = Field(None, max_length=500)
    source_name: Optional[str] = Field(None, max_length=200)
    publication_date: Optional[datetime] = None
    application_deadline: Optional[datetime] = None
    experience_requirements: Optional[str] = Field(None, max_length=200)
    education_requirements: Optional[str] = Field(None, max_length=200)
    is_active: bool = True


class OpportunityCreate(OpportunityBase):
    pass


class OpportunityUpdate(BaseSchema):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    organization: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    category: Optional[str] = Field(None, max_length=100)
    opportunity_type: Optional[str] = Field(None, max_length=100)
    required_skills: Optional[str] = Field(None, max_length=1000)
    preferred_skills: Optional[str] = Field(None, max_length=1000)
    eligibility_criteria: Optional[str] = None
    location: Optional[str] = Field(None, max_length=200)
    remote_type: Optional[str] = Field(None, max_length=50)
    stipend_salary: Optional[str] = Field(None, max_length=200)
    application_url: Optional[str] = Field(None, max_length=500)
    source_name: Optional[str] = Field(None, max_length=200)
    publication_date: Optional[datetime] = None
    application_deadline: Optional[datetime] = None
    experience_requirements: Optional[str] = Field(None, max_length=200)
    education_requirements: Optional[str] = Field(None, max_length=200)
    is_active: Optional[bool] = None


class OpportunityResponse(OpportunityBase):
    id: str
    created_at: datetime
    updated_at: datetime


# --- Opportunity List Item (lightweight for listing/search) ---

class OpportunityListItem(BaseSchema):
    id: str
    title: str
    organization: str
    category: Optional[str]
    opportunity_type: Optional[str]
    location: Optional[str]
    remote_type: Optional[str]
    stipend_salary: Optional[str]
    application_deadline: Optional[datetime]
    source_name: Optional[str]
    is_active: bool


# --- Opportunity Skill ---

class OpportunitySkillBase(BaseSchema):
    skill_name: str = Field(..., min_length=1, max_length=100)
    is_required: bool = True


class OpportunitySkillCreate(OpportunitySkillBase):
    pass


class OpportunitySkillResponse(OpportunitySkillBase):
    id: str
    opportunity_id: str
    created_at: datetime


# --- Opportunity with Skills ---

class OpportunityDetailResponse(OpportunityResponse):
    skills: List[OpportunitySkillResponse] = []


# --- Search / Filter params ---

class OpportunitySearchParams(BaseSchema):
    q: Optional[str] = None
    category: Optional[str] = None
    opportunity_type: Optional[str] = None
    location: Optional[str] = None
    remote_type: Optional[str] = None
    source_name: Optional[str] = None
    is_active: Optional[bool] = None
    skip: int = Field(0, ge=0)
    limit: int = Field(100, ge=1, le=1000)
    sort_by: str = Field("created_at")
    sort_order: str = Field("desc")

    @field_validator("sort_order")
    @classmethod
    def validate_sort_order(cls, v: str) -> str:
        if v not in ("asc", "desc"):
            raise ValueError("sort_order must be 'asc' or 'desc'")
        return v

    @field_validator("sort_by")
    @classmethod
    def validate_sort_by(cls, v: str) -> str:
        allowed = {"created_at", "title", "application_deadline", "organization"}
        if v not in allowed:
            raise ValueError(f"sort_by must be one of: {', '.join(sorted(allowed))}")
        return v


# --- Paginated response ---

class OpportunityPaginatedResponse(BaseSchema):
    items: List[OpportunityListItem]
    total: int
    skip: int
    limit: int


# --- Matching ---

class MatchDetail(BaseSchema):
    eligible: bool
    score: float
    matching_skills: List[str]
    missing_skills: List[str]
    reasons: List[str]
    concerns: List[str]


class OpportunityMatchResponse(BaseSchema):
    opportunity_id: str
    profile_id: str
    match: MatchDetail


# --- Discovery ---

class DiscoveryResult(BaseSchema):
    provider: str
    opportunities_found: int
    opportunities_added: int
    opportunities_skipped: int
    errors: List[str] = []

from sqlalchemy import (
    Column,
    String,
    Text,
    Integer,
    DateTime,
    Boolean,
    ForeignKey,
    Index,
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.db.base import Base


class Opportunity(Base):
    __tablename__ = "opportunities"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False, index=True)
    organization = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=True)
    category = Column(String, nullable=True, index=True)
    opportunity_type = Column(String, nullable=True, index=True)
    required_skills = Column(Text, nullable=True)
    preferred_skills = Column(Text, nullable=True)
    eligibility_criteria = Column(Text, nullable=True)
    location = Column(String, nullable=True, index=True)
    remote_type = Column(String, nullable=True)  # remote, hybrid, onsite
    stipend_salary = Column(String, nullable=True)
    application_url = Column(String, nullable=True, index=True)
    source_name = Column(String, nullable=True, index=True)
    publication_date = Column(DateTime(timezone=True), nullable=True)
    application_deadline = Column(DateTime(timezone=True), nullable=True, index=True)
    experience_requirements = Column(String, nullable=True)
    education_requirements = Column(String, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    skills = relationship(
        "OpportunitySkill", back_populates="opportunity", cascade="all, delete-orphan"
    )

    __table_args__ = (
        Index("ix_opportunities_category_active", "category", "is_active"),
        Index("ix_opportunities_deadline_active", "application_deadline", "is_active"),
    )


class OpportunitySkill(Base):
    __tablename__ = "opportunity_skills"

    id = Column(String, primary_key=True, index=True)
    opportunity_id = Column(
        String, ForeignKey("opportunities.id", ondelete="CASCADE"), nullable=False, index=True
    )
    skill_name = Column(String, nullable=False, index=True)
    is_required = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    opportunity = relationship("Opportunity", back_populates="skills")

"""Base classes for opportunity discovery providers."""

from abc import ABC, abstractmethod
from typing import List, Dict, Optional
from datetime import datetime


class DiscoveryProvider(ABC):
    """Abstract base class for opportunity discovery providers."""

    def __init__(self, name: str, config: Optional[dict] = None):
        self.name = name
        self.config = config or {}

    @abstractmethod
    def fetch_opportunities(self) -> List[Dict]:
        """Fetch opportunities from the source.

        Returns a list of opportunity dicts compatible with OpportunityCreate schema.
        Must not raise exceptions on network failures — return empty list with errors logged.
        """
        raise NotImplementedError

    def is_configured(self) -> bool:
        """Return True if the provider is configured and can fetch."""
        return True

    def health_check(self) -> Dict:
        """Return health status of the provider."""
        return {
            "provider": self.name,
            "configured": self.is_configured(),
            "status": "ok" if self.is_configured() else "not_configured",
        }


class SampleDataProvider(DiscoveryProvider):
    """Local sample data provider for testing and development.

    Provides built-in sample opportunities without any external network access.
    """

    def __init__(self, name: str = "sample", config: Optional[dict] = None):
        super().__init__(name, config)
        self.sample_data = config.get("opportunities", []) if config else []

    def is_configured(self) -> bool:
        return True

    def fetch_opportunities(self) -> List[Dict]:
        """Return the configured sample opportunities."""
        opportunities = []
        for item in self.sample_data:
            opp = {
                "title": item.get("title", "Sample Opportunity"),
                "organization": item.get("organization", "Sample Org"),
                "description": item.get("description", ""),
                "category": item.get("category", "internship"),
                "opportunity_type": item.get("opportunity_type", "internship"),
                "required_skills": item.get("required_skills", ""),
                "preferred_skills": item.get("preferred_skills", ""),
                "eligibility_criteria": item.get("eligibility_criteria", ""),
                "location": item.get("location", ""),
                "remote_type": item.get("remote_type", "remote"),
                "stipend_salary": item.get("stipend_salary", ""),
                "application_url": item.get("application_url", ""),
                "source_name": self.name,
                "publication_date": item.get("publication_date"),
                "application_deadline": item.get("application_deadline"),
                "experience_requirements": item.get("experience_requirements", ""),
                "education_requirements": item.get("education_requirements", ""),
                "is_active": item.get("is_active", True),
            }
            opportunities.append(opp)
        return opportunities


class RSSFeedProvider(DiscoveryProvider):
    """RSS/Atom feed provider for opportunity discovery.

    Fetches opportunities from RSS/Atom feeds where available.
    Respects feed structure without assuming specific website layouts.
    """

    def __init__(self, name: str = "rss", config: Optional[dict] = None):
        super().__init__(name, config)
        self.feed_url = config.get("feed_url", "") if config else ""
        self.timeout = config.get("timeout", 10) if config else 10

    def is_configured(self) -> bool:
        return bool(self.feed_url)

    def fetch_opportunities(self) -> List[Dict]:
        """Fetch opportunities from an RSS/Atom feed.

        Returns empty list on any network/parsing failure.
        """
        if not self.is_configured():
            return []

        try:
            import feedparser  # type: ignore
        except ImportError:
            # feedparser not installed — return empty, no crash
            return []

        try:
            import urllib.request

            req = urllib.request.Request(
                self.feed_url,
                headers={"User-Agent": "GLaDOS/0.1 (local-first opportunity agent)"},
            )
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                data = resp.read()
        except Exception:
            # Network error, timeout, or unavailable source — graceful fallback
            return []

        try:
            feed = feedparser.parse(data)
        except Exception:
            return []

        opportunities = []
        for entry in feed.entries:
            opp = {
                "title": getattr(entry, "title", "") or "",
                "organization": getattr(entry, "author", None) or self.name,
                "description": getattr(entry, "summary", None)
                or getattr(entry, "description", None)
                or "",
                "category": "rss",
                "opportunity_type": "other",
                "required_skills": "",
                "preferred_skills": "",
                "eligibility_criteria": "",
                "location": "",
                "remote_type": "",
                "stipend_salary": "",
                "application_url": getattr(entry, "link", "") or "",
                "source_name": self.name,
                "publication_date": None,
                "application_deadline": None,
                "experience_requirements": "",
                "education_requirements": "",
                "is_active": True,
            }
            # Parse published date if available
            published = getattr(entry, "published_parsed", None)
            if published:
                try:
                    opp["publication_date"] = datetime(*published[:6])
                except Exception:
                    pass
            opportunities.append(opp)

        return opportunities

"""Discovery service that orchestrates multiple providers."""

from typing import List, Dict
from app.discovery.base import DiscoveryProvider


class DiscoveryService:
    """Orchestrates opportunity discovery from multiple providers."""

    def __init__(self, providers: List[DiscoveryProvider]):
        self.providers = providers

    def fetch_all(self) -> List[Dict]:
        """Fetch opportunities from all configured providers.

        Failures in one provider do not affect others.
        """
        all_opportunities: List[Dict] = []
        for provider in self.providers:
            try:
                results = provider.fetch_opportunities()
                all_opportunities.extend(results or [])
            except Exception:
                # Provider crashed — continue with others
                continue
        return all_opportunities

    def health(self) -> List[Dict]:
        """Return health status for all providers."""
        return [p.health_check() for p in self.providers]

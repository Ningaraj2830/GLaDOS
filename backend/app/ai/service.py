"""Provider-independent AI service interface.

Prepares GLaDOS for future integration with free LLM APIs. Keeps AI providers
separate from business logic, uses environment-based configuration, and provides
deterministic fallback behaviour when no AI provider is configured.
"""

from abc import ABC, abstractmethod
from typing import Optional, Dict, Any
import os


class AIService(ABC):
    """Abstract base class for AI service providers."""

    @abstractmethod
    def is_configured(self) -> bool:
        """Return True if the AI provider is configured and ready."""

    @abstractmethod
    def summarize_opportunity(self, opportunity_data: Dict[str, Any]) -> Optional[str]:
        """Generate a summary of an opportunity. Returns None if not available."""

    @abstractmethod
    def qualitative_match(self, profile_data: Dict[str, Any], opportunity_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Perform qualitative matching. Returns None if not available."""


class NoOpAIService(AIService):
    """Deterministic fallback AI service.

    Used when no AI provider is configured. Never makes external calls.
    """

    def is_configured(self) -> bool:
        return False

    def summarize_opportunity(self, opportunity_data: Dict[str, Any]) -> Optional[str]:
        return None

    def qualitative_match(self, profile_data: Dict[str, Any], opportunity_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        return None


class AIServiceManager:
    """Manages AI service selection based on environment configuration."""

    def __init__(self):
        self._service: AIService = NoOpAIService()
        self._provider_name: str = "none"

    def configure(self, service: AIService, provider_name: str) -> None:
        self._service = service
        self._provider_name = provider_name

    def get_service(self) -> AIService:
        return self._service

    def provider_name(self) -> str:
        return self._provider_name

    def is_configured(self) -> bool:
        return self._service.is_configured()


# Global AI service manager (configured at app startup via environment)
ai_manager = AIServiceManager()


def configure_ai_from_env() -> None:
    """Configure AI service from environment variables.

    Reads AI_PROVIDER env var. Supported: "none" (default, no-op).
    Future providers can be added here without changing business logic.
    """
    provider = os.environ.get("AI_PROVIDER", "none").lower()

    if provider == "none":
        ai_manager.configure(NoOpAIService(), "none")
    else:
        # Unknown provider — fall back to no-op, never crash
        ai_manager.configure(NoOpAIService(), "none")

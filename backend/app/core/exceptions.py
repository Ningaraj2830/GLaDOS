from fastapi import HTTPException


class ProfileNotFoundError(HTTPException):
    def __init__(self, profile_id: str) -> None:
        super().__init__(
            status_code=404,
            detail=f"Profile with id '{profile_id}' not found",
        )


class ResourceNotFoundError(HTTPException):
    def __init__(self, resource: str, resource_id: str) -> None:
        super().__init__(
            status_code=404,
            detail=f"{resource} with id '{resource_id}' not found",
        )

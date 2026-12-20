"""Lists the languages that can be executed on this server."""
from fastapi import APIRouter

from app.schemas.run import LanguageInfo
from app.services.languages import available_languages, version_of

router = APIRouter()


# Plain `def` (not `async def`): FastAPI runs it in a thread pool, which is
# right here because the first call spawns `<interpreter> --version`.
@router.get("/languages", response_model=list[LanguageInfo])
def list_languages() -> list[LanguageInfo]:
    """Return every installed language with its detected version."""
    return [
        LanguageInfo(id=lang.id, label=lang.label, version=version_of(lang))
        for lang in available_languages()
    ]


from fastapi import APIRouter, Depends
from middleware import get_current_user

router = APIRouter(tags=["Reports"], dependencies=[Depends(get_current_user)])


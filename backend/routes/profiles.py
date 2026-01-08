# User Profile API Routes
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models import User, UserProfile
from schemas import (
    UserProfileCreate, 
    UserProfileResponse, 
    UserProfileUpdate,
    MessageResponse
)
from auth import get_current_user

router = APIRouter(prefix="/profiles", tags=["user-profiles"])

@router.post("", response_model=UserProfileResponse)
async def create_user_profile(
    profile: UserProfileCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a new user profile.
    
    Args:
        profile: Profile data to create
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created profile information
        
    Raises:
        HTTPException: If profile already exists
    """
    # Check if profile already exists
    existing_profile = db.query(UserProfile).filter(
        UserProfile.user_id == current_user.id
    ).first()
    
    if existing_profile:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Profile already exists for this user"
        )
    
    # Create new profile
    db_profile = UserProfile(
        user_id=current_user.id,
        skin_concerns=profile.skin_concerns,
        daily_routine=profile.daily_routine,
        goals=profile.goals,
        preferences=profile.preferences
    )
    
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    
    return db_profile

@router.get("/me", response_model=UserProfileResponse)
async def get_user_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get current user's profile.
    
    Args:
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        User profile information
        
    Raises:
        HTTPException: If profile not found
    """
    profile = db.query(UserProfile).filter(
        UserProfile.user_id == current_user.id
    ).first()
    
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )
    
    return profile

@router.put("/me", response_model=UserProfileResponse)
async def update_user_profile(
    profile: UserProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update current user's profile.
    
    Args:
        profile: Profile data to update
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated profile information
        
    Raises:
        HTTPException: If profile not found
    """
    db_profile = db.query(UserProfile).filter(
        UserProfile.user_id == current_user.id
    ).first()
    
    if not db_profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )
    
    # Update profile fields
    update_data = profile.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_profile, field, value)
    
    db.commit()
    db.refresh(db_profile)
    
    return db_profile

@router.delete("/me", response_model=MessageResponse)
async def delete_user_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete current user's profile.
    
    Args:
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Success message
        
    Raises:
        HTTPException: If profile not found
    """
    db_profile = db.query(UserProfile).filter(
        UserProfile.user_id == current_user.id
    ).first()
    
    if not db_profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )
    
    db.delete(db_profile)
    db.commit()
    
    return {"message": "Profile deleted successfully"}

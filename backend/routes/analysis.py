# Analysis Session API Routes
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import User, AnalysisSession
from schemas import (
    AnalysisSessionCreate,
    AnalysisSessionResponse,
    AnalysisSessionUpdate,
    PaginationParams
)
from auth import get_current_user

router = APIRouter(prefix="/analysis", tags=["analysis-sessions"])

@router.post("", response_model=AnalysisSessionResponse)
async def create_analysis_session(
    session: AnalysisSessionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a new analysis session.
    
    Args:
        session: Analysis session data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created analysis session
    """
    db_session = AnalysisSession(
        user_id=current_user.id,
        image_url=session.image_url,
        analysis_results=session.analysis_results,
        skin_conditions=session.skin_conditions,
        recommendations=session.recommendations,
        confidence_score=session.confidence_score
    )
    
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    
    return db_session

@router.get("/history", response_model=List[AnalysisSessionResponse])
async def get_analysis_history(
    pagination: PaginationParams = Depends(),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get user's analysis history.
    
    Args:
        pagination: Pagination parameters
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        List of analysis sessions
    """
    sessions = db.query(AnalysisSession).filter(
        AnalysisSession.user_id == current_user.id
    ).order_by(AnalysisSession.created_at.desc()).offset(
        pagination.offset
    ).limit(pagination.limit).all()
    
    return sessions

@router.get("/{session_id}", response_model=AnalysisSessionResponse)
async def get_analysis_session(
    session_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get a specific analysis session.
    
    Args:
        session_id: ID of the analysis session
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Analysis session information
        
    Raises:
        HTTPException: If session not found
    """
    session = db.query(AnalysisSession).filter(
        AnalysisSession.id == session_id,
        AnalysisSession.user_id == current_user.id
    ).first()
    
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Analysis session not found"
        )
    
    return session

@router.put("/{session_id}", response_model=AnalysisSessionResponse)
async def update_analysis_session(
    session_id: str,
    session_update: AnalysisSessionUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update an analysis session.
    
    Args:
        session_id: ID of the analysis session
        session_update: Updated session data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated analysis session
        
    Raises:
        HTTPException: If session not found
    """
    db_session = db.query(AnalysisSession).filter(
        AnalysisSession.id == session_id,
        AnalysisSession.user_id == current_user.id
    ).first()
    
    if not db_session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Analysis session not found"
        )
    
    # Update session fields
    update_data = session_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_session, field, value)
    
    db.commit()
    db.refresh(db_session)
    
    return db_session

@router.delete("/{session_id}")
async def delete_analysis_session(
    session_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete an analysis session.
    
    Args:
        session_id: ID of the analysis session
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Success message
        
    Raises:
        HTTPException: If session not found
    """
    db_session = db.query(AnalysisSession).filter(
        AnalysisSession.id == session_id,
        AnalysisSession.user_id == current_user.id
    ).first()
    
    if not db_session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Analysis session not found"
        )
    
    db.delete(db_session)
    db.commit()
    
    return {"message": "Analysis session deleted successfully"}

@router.get("/stats/summary")
async def get_analysis_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get analysis statistics for the current user.
    
    Args:
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Analysis statistics
    """
    # Get total analyses count
    total_analyses = db.query(AnalysisSession).filter(
        AnalysisSession.user_id == current_user.id
    ).count()
    
    # Get latest analysis
    latest_analysis = db.query(AnalysisSession).filter(
        AnalysisSession.user_id == current_user.id
    ).order_by(AnalysisSession.created_at.desc()).first()
    
    # Get average confidence score
    avg_confidence = db.query(AnalysisSession.confidence_score).filter(
        AnalysisSession.user_id == current_user.id,
        AnalysisSession.confidence_score.isnot(None)
    ).all()
    
    avg_confidence_score = None
    if avg_confidence:
        scores = [score[0] for score in avg_confidence]
        avg_confidence_score = sum(scores) / len(scores)
    
    # Get unique skin conditions
    all_conditions = []
    sessions = db.query(AnalysisSession).filter(
        AnalysisSession.user_id == current_user.id,
        AnalysisSession.skin_conditions.isnot(None)
    ).all()
    
    for session in sessions:
        if session.skin_conditions:
            all_conditions.extend(session.skin_conditions)
    
    unique_conditions = list(set(all_conditions))
    
    return {
        "total_analyses": total_analyses,
        "latest_analysis": latest_analysis.created_at if latest_analysis else None,
        "average_confidence": float(avg_confidence_score) if avg_confidence_score else None,
        "skin_conditions": unique_conditions
    }

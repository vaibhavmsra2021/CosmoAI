# Pydantic Schemas for CosmoAI Backend
from pydantic import BaseModel, EmailStr, validator
from typing import List, Optional, Dict, Any
from datetime import datetime, date
from decimal import Decimal

# Base schemas
class UserBase(BaseModel):
    email: EmailStr
    name: str
    age: Optional[int] = None
    gender: Optional[str] = None
    skin_type: Optional[str] = None

class UserCreate(UserBase):
    password: str
    
    @validator('password')
    def validate_password(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        return v

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: str
    created_at: datetime
    is_active: bool
    
    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    skin_type: Optional[str] = None

# User Profile schemas
class UserProfileBase(BaseModel):
    skin_concerns: Optional[List[str]] = None
    daily_routine: Optional[Dict[str, Any]] = None
    goals: Optional[List[str]] = None
    preferences: Optional[Dict[str, Any]] = None

class UserProfileCreate(UserProfileBase):
    pass

class UserProfileResponse(UserProfileBase):
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class UserProfileUpdate(UserProfileBase):
    pass

# Analysis Session schemas
class AnalysisSessionBase(BaseModel):
    image_url: str
    analysis_results: Optional[Dict[str, Any]] = None
    skin_conditions: Optional[List[str]] = None
    recommendations: Optional[List[str]] = None
    confidence_score: Optional[Decimal] = None

class AnalysisSessionCreate(AnalysisSessionBase):
    pass

class AnalysisSessionResponse(AnalysisSessionBase):
    id: str
    user_id: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class AnalysisSessionUpdate(BaseModel):
    analysis_results: Optional[Dict[str, Any]] = None
    skin_conditions: Optional[List[str]] = None
    recommendations: Optional[List[str]] = None
    confidence_score: Optional[Decimal] = None

# Product schemas
class ProductBase(BaseModel):
    name: str
    brand: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    ingredients: Optional[List[str]] = None
    skin_types: Optional[List[str]] = None
    concerns: Optional[List[str]] = None
    price: Optional[Decimal] = None
    image_url: Optional[str] = None
    rating: Optional[Decimal] = None

class ProductCreate(ProductBase):
    pass

class ProductResponse(ProductBase):
    id: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    brand: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    ingredients: Optional[List[str]] = None
    skin_types: Optional[List[str]] = None
    concerns: Optional[List[str]] = None
    price: Optional[Decimal] = None
    image_url: Optional[str] = None
    rating: Optional[Decimal] = None

# User Routine schemas
class UserRoutineBase(BaseModel):
    routine_name: str
    products: Optional[List[str]] = None
    steps: Optional[List[Dict[str, Any]]] = None
    frequency: Optional[str] = None
    is_active: bool = True

class UserRoutineCreate(UserRoutineBase):
    pass

class UserRoutineResponse(UserRoutineBase):
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class UserRoutineUpdate(BaseModel):
    routine_name: Optional[str] = None
    products: Optional[List[str]] = None
    steps: Optional[List[Dict[str, Any]]] = None
    frequency: Optional[str] = None
    is_active: Optional[bool] = None

# User Progress schemas
class UserProgressBase(BaseModel):
    date: date
    routine_completed: bool = False
    skin_condition_score: Optional[int] = None
    notes: Optional[str] = None
    photos: Optional[List[str]] = None
    
    @validator('skin_condition_score')
    def validate_score(cls, v):
        if v is not None and (v < 1 or v > 10):
            raise ValueError('Skin condition score must be between 1 and 10')
        return v

class UserProgressCreate(UserProgressBase):
    pass

class UserProgressResponse(UserProgressBase):
    id: str
    user_id: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class UserProgressUpdate(BaseModel):
    routine_completed: Optional[bool] = None
    skin_condition_score: Optional[int] = None
    notes: Optional[str] = None
    photos: Optional[List[str]] = None

# Product Review schemas
class ProductReviewBase(BaseModel):
    rating: int
    review_text: Optional[str] = None
    is_verified: bool = False
    
    @validator('rating')
    def validate_rating(cls, v):
        if v < 1 or v > 5:
            raise ValueError('Rating must be between 1 and 5')
        return v

class ProductReviewCreate(ProductReviewBase):
    product_id: str

class ProductReviewResponse(ProductReviewBase):
    id: str
    user_id: str
    product_id: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class ProductReviewUpdate(BaseModel):
    rating: Optional[int] = None
    review_text: Optional[str] = None
    is_verified: Optional[bool] = None

# Authentication schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    user_id: Optional[str] = None

# Statistics schemas
class UserStats(BaseModel):
    total_analyses: int
    last_analysis: Optional[datetime]
    average_confidence: Optional[Decimal]
    skin_conditions: List[str]
    total_routines: int
    active_routines: int

# Pagination schemas
class PaginationParams(BaseModel):
    limit: int = 20
    offset: int = 0
    
    @validator('limit')
    def validate_limit(cls, v):
        if v < 1 or v > 100:
            raise ValueError('Limit must be between 1 and 100')
        return v
    
    @validator('offset')
    def validate_offset(cls, v):
        if v < 0:
            raise ValueError('Offset must be non-negative')
        return v

# Response schemas
class MessageResponse(BaseModel):
    message: str

class ErrorResponse(BaseModel):
    detail: str

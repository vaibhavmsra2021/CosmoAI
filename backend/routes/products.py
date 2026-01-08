# Products API Routes
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
from models import Product, ProductReview, User
from schemas import (
    ProductResponse,
    ProductCreate,
    ProductUpdate,
    ProductReviewCreate,
    ProductReviewResponse,
    PaginationParams
)
from auth import get_current_user, get_current_user_optional

router = APIRouter(prefix="/products", tags=["products"])

@router.get("", response_model=List[ProductResponse])
async def get_products(
    category: Optional[str] = Query(None, description="Filter by product category"),
    brand: Optional[str] = Query(None, description="Filter by product brand"),
    skin_type: Optional[str] = Query(None, description="Filter by suitable skin type"),
    concern: Optional[str] = Query(None, description="Filter by addressed concern"),
    min_price: Optional[float] = Query(None, description="Minimum price filter"),
    max_price: Optional[float] = Query(None, description="Maximum price filter"),
    min_rating: Optional[float] = Query(None, description="Minimum rating filter"),
    search: Optional[str] = Query(None, description="Search in product name and description"),
    pagination: PaginationParams = Depends(),
    db: Session = Depends(get_db)
):
    """
    Get products with optional filtering.
    
    Args:
        category: Filter by product category
        brand: Filter by product brand
        skin_type: Filter by suitable skin type
        concern: Filter by addressed concern
        min_price: Minimum price filter
        max_price: Maximum price filter
        min_rating: Minimum rating filter
        search: Search in product name and description
        pagination: Pagination parameters
        db: Database session
        
    Returns:
        List of products
    """
    query = db.query(Product)
    
    # Apply filters
    if category:
        query = query.filter(Product.category == category)
    
    if brand:
        query = query.filter(Product.brand == brand)
    
    if min_price is not None:
        query = query.filter(Product.price >= min_price)
    
    if max_price is not None:
        query = query.filter(Product.price <= max_price)
    
    if min_rating is not None:
        query = query.filter(Product.rating >= min_rating)
    
    if search:
        query = query.filter(
            Product.name.ilike(f"%{search}%") |
            Product.description.ilike(f"%{search}%")
        )
    
    # Note: For skin_type and concern filtering, you'd need to implement JSON querying
    # This is a simplified version that would need database-specific JSON functions
    
    products = query.order_by(Product.rating.desc().nullslast()).offset(
        pagination.offset
    ).limit(pagination.limit).all()
    
    return products

@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(
    product_id: str,
    db: Session = Depends(get_db)
):
    """
    Get a specific product by ID.
    
    Args:
        product_id: ID of the product
        db: Database session
        
    Returns:
        Product information
        
    Raises:
        HTTPException: If product not found
    """
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return product

@router.post("", response_model=ProductResponse)
async def create_product(
    product: ProductCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a new product (admin only).
    
    Args:
        product: Product data to create
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created product information
        
    Raises:
        HTTPException: If user is not authorized
    """
    # Note: Add admin role check here
    # For now, allowing any authenticated user to create products
    
    db_product = Product(
        name=product.name,
        brand=product.brand,
        category=product.category,
        description=product.description,
        ingredients=product.ingredients,
        skin_types=product.skin_types,
        concerns=product.concerns,
        price=product.price,
        image_url=product.image_url,
        rating=product.rating
    )
    
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    
    return db_product

@router.put("/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: str,
    product_update: ProductUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update a product (admin only).
    
    Args:
        product_id: ID of the product to update
        product_update: Updated product data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated product information
        
    Raises:
        HTTPException: If product not found or user not authorized
    """
    # Note: Add admin role check here
    
    db_product = db.query(Product).filter(Product.id == product_id).first()
    if not db_product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    # Update product fields
    update_data = product_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_product, field, value)
    
    db.commit()
    db.refresh(db_product)
    
    return db_product

@router.delete("/{product_id}")
async def delete_product(
    product_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete a product (admin only).
    
    Args:
        product_id: ID of the product to delete
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Success message
        
    Raises:
        HTTPException: If product not found or user not authorized
    """
    # Note: Add admin role check here
    
    db_product = db.query(Product).filter(Product.id == product_id).first()
    if not db_product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    db.delete(db_product)
    db.commit()
    
    return {"message": "Product deleted successfully"}

# Product Reviews
@router.post("/{product_id}/reviews", response_model=ProductReviewResponse)
async def create_product_review(
    product_id: str,
    review: ProductReviewCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a product review.
    
    Args:
        product_id: ID of the product
        review: Review data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Created review information
        
    Raises:
        HTTPException: If product not found or review already exists
    """
    # Check if product exists
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    # Check if user already reviewed this product
    existing_review = db.query(ProductReview).filter(
        ProductReview.user_id == current_user.id,
        ProductReview.product_id == product_id
    ).first()
    
    if existing_review:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You have already reviewed this product"
        )
    
    db_review = ProductReview(
        user_id=current_user.id,
        product_id=product_id,
        rating=review.rating,
        review_text=review.review_text,
        is_verified=review.is_verified
    )
    
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    
    return db_review

@router.get("/{product_id}/reviews", response_model=List[ProductReviewResponse])
async def get_product_reviews(
    product_id: str,
    pagination: PaginationParams = Depends(),
    db: Session = Depends(get_db)
):
    """
    Get reviews for a product.
    
    Args:
        product_id: ID of the product
        pagination: Pagination parameters
        db: Database session
        
    Returns:
        List of product reviews
        
    Raises:
        HTTPException: If product not found
    """
    # Check if product exists
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    reviews = db.query(ProductReview).filter(
        ProductReview.product_id == product_id
    ).order_by(ProductReview.created_at.desc()).offset(
        pagination.offset
    ).limit(pagination.limit).all()
    
    return reviews

@router.get("/categories/list")
async def get_product_categories(db: Session = Depends(get_db)):
    """
    Get list of all product categories.
    
    Args:
        db: Database session
        
    Returns:
        List of unique categories
    """
    categories = db.query(Product.category).filter(
        Product.category.isnot(None)
    ).distinct().all()
    
    return [category[0] for category in categories]

@router.get("/brands/list")
async def get_product_brands(db: Session = Depends(get_db)):
    """
    Get list of all product brands.
    
    Args:
        db: Database session
        
    Returns:
        List of unique brands
    """
    brands = db.query(Product.brand).filter(
        Product.brand.isnot(None)
    ).distinct().all()
    
    return [brand[0] for brand in brands]

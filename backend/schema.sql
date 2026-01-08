# Database Schema Migration for CosmoAI
# This file contains the SQL schema for creating all tables

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    age INTEGER,
    gender VARCHAR(50),
    skin_type VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);

-- User profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    skin_concerns JSONB,
    daily_routine JSONB,
    goals JSONB,
    preferences JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Analysis sessions table
CREATE TABLE IF NOT EXISTS analysis_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    image_url TEXT,
    analysis_results JSONB,
    skin_conditions JSONB,
    recommendations JSONB,
    confidence_score DECIMAL(5,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(255),
    category VARCHAR(100),
    description TEXT,
    ingredients JSONB,
    skin_types JSONB,
    concerns JSONB,
    price DECIMAL(10,2),
    image_url TEXT,
    rating DECIMAL(3,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- User routines table
CREATE TABLE IF NOT EXISTS user_routines (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    routine_name VARCHAR(255) NOT NULL,
    products JSONB,
    steps JSONB,
    frequency VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- User progress table
CREATE TABLE IF NOT EXISTS user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    routine_completed BOOLEAN DEFAULT FALSE,
    skin_condition_score INTEGER CHECK (skin_condition_score >= 1 AND skin_condition_score <= 10),
    notes TEXT,
    photos JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Product reviews table
CREATE TABLE IF NOT EXISTS product_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_analysis_sessions_user_id ON analysis_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_analysis_sessions_created_at ON analysis_sessions(created_at);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_user_routines_user_id ON user_routines(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_date ON user_progress(date);
CREATE INDEX IF NOT EXISTS idx_product_reviews_product_id ON product_reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_user_id ON product_reviews(user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON user_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_routines_updated_at BEFORE UPDATE ON user_routines
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_product_reviews_updated_at BEFORE UPDATE ON product_reviews
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO products (name, brand, category, description, ingredients, skin_types, concerns, price, rating) VALUES
('Salicylic Acid 2% Solution', 'The Ordinary', 'Treatment', 'Unclogs pores and reduces breakouts', '["Salicylic Acid", "Water", "Glycerin"]', '["Oily", "Combination", "Acne-prone"]', '["Acne", "Blackheads", "Clogged Pores"]', 7.20, 4.5),
('Niacinamide 10% + Zinc 1%', 'The Ordinary', 'Treatment', 'Reduces blemishes and balances oil production', '["Niacinamide", "Zinc PCA", "Water"]', '["Oily", "Combination", "Acne-prone"]', '["Acne", "Oiliness", "Large Pores"]', 6.10, 4.3),
('Hyaluronic Acid 2% + B5', 'The Ordinary', 'Hydration', 'Intense hydration for all skin types', '["Hyaluronic Acid", "Vitamin B5", "Water"]', '["All"]', '["Dehydration", "Fine Lines", "Dryness"]', 7.70, 4.6),
('Retinol 0.5% in Squalane', 'The Ordinary', 'Anti-aging', 'Gentle retinol for anti-aging benefits', '["Retinol", "Squalane", "Vitamin E"]', '["Normal", "Dry", "Mature"]', '["Aging", "Fine Lines", "Dark Spots"]', 8.90, 4.4),
('Vitamin C Suspension 23% + HA Spheres 2%', 'The Ordinary', 'Brightening', 'High-potency vitamin C for brightening', '["Ascorbic Acid", "Hyaluronic Acid", "Water"]', '["Normal", "Dry", "Mature"]', '["Dark Spots", "Dullness", "Uneven Tone"]', 6.80, 4.2);

-- Create a function to get user statistics
CREATE OR REPLACE FUNCTION get_user_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_analyses', COUNT(a.id),
        'last_analysis', MAX(a.created_at),
        'average_confidence', AVG(a.confidence_score),
        'skin_conditions', json_agg(DISTINCT jsonb_array_elements_text(a.skin_conditions)),
        'total_routines', COUNT(r.id),
        'active_routines', COUNT(r.id) FILTER (WHERE r.is_active = TRUE)
    ) INTO result
    FROM users u
    LEFT JOIN analysis_sessions a ON u.id = a.user_id
    LEFT JOIN user_routines r ON u.id = r.user_id
    WHERE u.id = user_uuid
    GROUP BY u.id;
    
    RETURN COALESCE(result, '{}'::json);
END;
$$ LANGUAGE plpgsql;

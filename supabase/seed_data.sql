-- Create a test user (inserted into auth.users)
-- NOTE: In Supabase, inserting directly into auth.users is tricky via SQL editor due to permissions. 
-- Instead, we will just insert into public.profiles assuming a user exists, OR we rely on the user manually signing up.
-- BUT, for 'properties', we can insert dummy data linked to a placeholder UUID for now, or use a specific known UUID if the user signs up.

-- Strategy: Create a 'seed' user via SQL is hard because of password hashing.
-- Alternative: We will just insert properties with a generated owner_id, but this might violate FK if that ID doesn't exist in profiles (and auth.users).
-- Workaround: We'll create a fake profile entry that might be "orphan" if we can't insert to auth.users, but public.profiles references auth.users.
-- So we MUST have a user in auth.users.

-- SIMPLER: Use the `supabase_admin` role (if available) or just ask user to Sign Up in the UI, then run this script with their User ID.
-- OR: Just generic seed script that the user can modify?

-- Let's try to insert into auth.users (works if run as superuser in SQL Editor)
INSERT INTO auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, recovery_sent_at, last_sign_in_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
VALUES
  ('00000000-0000-0000-0000-000000000000', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'authenticated', 'authenticated', 'demo@e1prop.com', crypt('password123', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Demo User"}', now(), now(), '', '', '', '')
ON CONFLICT (id) DO NOTHING;

-- Profile should be created automatically by trigger, but just in case or to update role
INSERT INTO public.profiles (id, full_name, role, avatar_url, email)
VALUES
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Demo Owner', 'seller', 'https://images.unsplash.com/photo-1709785980187-5504ce6b7d55?w=400&h=400&fit=crop', 'demo@e1prop.com')
ON CONFLICT (id) DO UPDATE SET role = 'seller';

-- Seed Properties
INSERT INTO public.properties (owner_id, title, description, price, address, city, type, status, bedrooms, bathrooms, sqft, images, features)
VALUES
  (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'Modern Luxury Villa',
    'Experience the epitome of luxury living in this stunning modern villa. Featuring floor-to-ceiling windows, a private infinity pool, and smart home automation.',
    2500000,
    '123 Palm Avenue',
    'Miami',
    'House',
    'available',
    5,
    4.5,
    4500,
    ARRAY['https://images.unsplash.com/photo-1549565513-24bc12e50e96?w=1200', 'https://images.unsplash.com/photo-1628281670086-105ea9b7516f?w=1200'],
    '{"pool": true, "gym": true, "smart_home": true, "garage": 3}'::jsonb
  ),
  (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'Downtown Loft with City Views',
    'Stylish loft in the heart of the city. Perfect for young professionals. Walking distance to all major attractions.',
    850000,
    '456 unexpected St',
    'New York',
    'Apartment',
    'available',
    2,
    2,
    1200,
    ARRAY['https://images.unsplash.com/photo-1758548157747-285c7012db5b?w=1200', 'https://images.unsplash.com/photo-1757439402190-99b73ac8e807?w=1200'],
    '{"doorman": true, "rooftop": true, "gym": false}'::jsonb
  ),
  (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'Cozy Countryside Cottage',
    'Escape the hustle and bustle in this charming cottage. Large garden, fireplace, and newly renovated kitchen.',
    450000,
    '789 Oak Lane',
    'Nashville',
    'House',
    'sold',
    3,
    2,
    1800,
    ARRAY['https://images.unsplash.com/photo-1628281670086-105ea9b7516f?w=1200'], -- Reusing image for demo
    '{"fireplace": true, "garden": true}'::jsonb
  );

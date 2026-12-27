# GAZMETEK static fallback

This folder is a responsive static implementation of GAZMETEK. It does not use Next.js/Supabase because Node.js/npm and Supabase credentials were not available in the current environment.

## Run locally

Open `index.html` directly, or serve the folder with any static server. For example, after installing Node.js:

```powershell
npx serve .
```

## Current data behavior

- Products fall back to built-in demo selections.
- The demo admin in `admin.html` reads/writes `localStorage` in the current browser.
- Product data is not shared across devices or users.
- The static admin is **not secure** and must not be presented as production authentication.

## Supabase setup guide

1. Create a Supabase project at https://supabase.com.
2. In Project Settings > API, copy the Project URL and Publishable Key (not the legacy/service-role secret).
3. Create a `products` table with fields matching the app: `id`, `name`, `brand`, `price`, `old_price`, `category`, `image`, `affiliate_url`, `description`, `details`, `featured`, `newest`, `available`, and `created_at`.
4. Create a private Storage bucket for permitted product images.
5. Enable Supabase Auth and create an admin account in Authentication.
6. Configure RLS policies so public visitors can read published products and only authenticated admins can insert/update/delete.
7. Provide the Project URL and Publishable Key to deploy a secure Next.js/Supabase version.

Never paste a service-role key into frontend code or public environment variables.

## Amazon content

Seed links are Amazon search URLs, not assigned affiliate links. Replace them with each product's approved affiliate URL and tracking ID. Use only images obtained through permitted affiliate tools or uploaded with permission. Confirm Amazon Associates eligibility and current operating policies.

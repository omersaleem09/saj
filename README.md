# Gold & Silver Luxury E-commerce Website

A complete, production-ready dynamic website for a gold and silver business — built with Next.js 14, Supabase, and Tailwind CSS. Features a luxurious black + gold aesthetic, a full admin panel for managing products and categories, image uploads, and WhatsApp integration on every product for live rate enquiries.

---

## ✨ Features

### Public Site
- 🏛️ **Luxury homepage** with hero, live rates, featured products, and categories
- 🛍️ **Product catalogue** with category and metal type filters
- 💎 **Detailed product pages** with image galleries, specs, and WhatsApp CTAs
- 📂 **Category browser** showing collections with product counts
- 📖 **About & Contact** pages
- 📱 **Fully responsive** — works beautifully on every device
- ⚡ **Fast** — server-rendered with smart revalidation

### Admin Panel (`/admin`)
- 🔐 **Secure authentication** via Supabase Auth
- 📊 **Dashboard** with stats and recent activity
- ➕ **Full CRUD** for products and categories
- 🖼️ **Image uploads** to Supabase Storage (with multiple images per product)
- ⚙️ **Live rate management** for gold (24K, 22K) and silver
- ⭐ **Featured products**, stock status, active/hidden toggles

### WhatsApp Integration
- 📲 Every product card has a **"Get Rates"** button
- Clicking it opens WhatsApp with a pre-formatted message containing:
  - Product name, category, metal type, purity, weight
  - Description and image link
  - Direct link back to the product page

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| Icons | Lucide React |
| Deployment | Vercel |

---

## 🚀 Quick Setup (Step-by-Step)

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free account.
2. Create a new project (remember the database password).
3. Wait ~2 minutes for it to provision.

### 3. Set up the database

1. In your Supabase project dashboard, click **SQL Editor** in the sidebar.
2. Click **New Query**.
3. Open the `supabase-schema.sql` file from this project, copy its entire content, and paste it into the editor.
4. Click **Run**. This creates all tables, indexes, RLS policies, the storage bucket, and seeds 7 starter categories.

### 4. Create your admin user

1. Still in Supabase, go to **Authentication → Users**.
2. Click **Add user → Create new user**.
3. Enter your email and a strong password (uncheck "Auto Confirm User" if you want email verification, or leave it checked for instant access).
4. Save these credentials — you'll use them to log into `/admin/login`.

### 5. Get your Supabase keys

1. Go to **Project Settings → API**.
2. Copy:
   - **Project URL** (starts with `https://...supabase.co`)
   - **anon public** key (a long JWT string)

### 6. Configure environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

NEXT_PUBLIC_WHATSAPP_NUMBER=92335305348
NEXT_PUBLIC_BUSINESS_NAME=Aurum & Argentum
NEXT_PUBLIC_BUSINESS_TAGLINE=Timeless Elegance in Gold & Silver
NEXT_PUBLIC_BUSINESS_EMAIL=info@yourbusiness.com
NEXT_PUBLIC_BUSINESS_ADDRESS=Karachi, Pakistan
```

> 💡 The WhatsApp number must be in international format **without** the `+` or any spaces. For Pakistan: `92` + `3XXXXXXXXX` = e.g. `92335305348`.

### 7. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — your site is live!

### 8. Log in to the admin panel

1. Visit [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Sign in with the admin credentials you created in step 4.
3. Start adding products and categories!

---

## 📦 Deploying to Vercel

### Option A: One-click deploy

1. Push this project to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import your repo.
3. Add the same environment variables from `.env.local` in the Vercel dashboard.
4. Click **Deploy**.

### Option B: CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts, then add env vars in the Vercel dashboard.

> ⚠️ **Important**: After deploying, update your Supabase project's **Authentication → URL Configuration → Site URL** to your Vercel URL (e.g. `https://your-site.vercel.app`).

---

## 📂 Project Structure

```
gold-silver-website/
├── app/
│   ├── page.tsx                # Homepage
│   ├── layout.tsx              # Root layout (fonts, navbar, footer)
│   ├── globals.css             # Global luxury styles
│   ├── products/
│   │   ├── page.tsx            # Product catalogue with filters
│   │   └── [id]/page.tsx       # Product detail page
│   ├── categories/page.tsx     # All categories grid
│   ├── about/page.tsx          # About/heritage page
│   ├── contact/page.tsx        # Contact page
│   └── admin/
│       ├── layout.tsx          # Admin sidebar layout
│       ├── login/page.tsx      # Admin login
│       ├── dashboard/page.tsx  # Stats dashboard
│       ├── products/           # Product CRUD
│       ├── categories/         # Category CRUD
│       └── settings/           # Live rates management
├── components/                 # Shared UI components
├── lib/
│   ├── supabase/               # Supabase clients (browser/server/middleware)
│   ├── types.ts                # TypeScript types
│   └── utils.ts                # WhatsApp builder, helpers
├── middleware.ts               # Protects /admin routes
├── supabase-schema.sql         # Database setup script
└── tailwind.config.ts          # Design system (colors, fonts, animations)
```

---

## 🎨 Customization

### Change the color palette
Edit `tailwind.config.ts` — the `gold` and `silver` color scales drive the entire design.

### Change fonts
Edit `app/layout.tsx`. Currently uses **Playfair Display** (serif headings) and **Inter** (body) from Google Fonts.

### Change the business info
Edit your `.env.local` — `NEXT_PUBLIC_BUSINESS_NAME`, etc.

### Customize the WhatsApp message
Edit `lib/utils.ts` → `buildWhatsAppLink()` to change what's sent when a customer clicks "Get Rates".

---

## 🔐 Security Notes

- The admin panel is protected by **Supabase Auth** + Next.js middleware.
- **Row Level Security (RLS)** is enabled on all tables — only authenticated admins can write.
- Public users can only read **active** products and categories.
- Image uploads require authentication.
- The anon key is safe to expose publicly (it's restricted by RLS).
- Never commit `.env.local` to git (it's in `.gitignore`).

---

## 🧰 Common Tasks

### Add a new admin user
Go to Supabase → Authentication → Users → Add user.

### Hide a product without deleting
Edit it and uncheck "Active / Visible".

### Change product order
Edit and toggle "Featured Product" — featured items appear first.

### Update gold/silver rates
Admin panel → Settings & Rates.

### Reset everything
Re-run `supabase-schema.sql` (it uses `IF NOT EXISTS` so it's safe to re-run, but to fully reset, drop tables first via SQL editor).

---

## 🐛 Troubleshooting

**"Failed to fetch" / login won't work**
- Check `.env.local` values match your Supabase project exactly.
- Restart the dev server after editing `.env.local`.

**Image upload fails**
- Make sure the `products` storage bucket exists (re-run the schema SQL).
- Check the bucket is public.

**Admin redirects to login forever**
- Clear browser cookies for the site.
- Make sure you have a user created in Supabase Auth.

**Categories not showing**
- They must be marked `is_active = true`. Check via admin panel.

---

## 📞 Support

For technical issues, check:
- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Vercel Docs](https://vercel.com/docs)

---

**Built with ❤️ for fine craftsmanship.**

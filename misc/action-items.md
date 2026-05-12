# Action Items — Your Side

> Each item below is atomic: one action, one outcome, one thing to hand back.  
> Complete all 10 before the next development session.

---

## Item 1 — Fork vlrggapi on GitHub

**What:** Fork the open-source VLR.gg scraper to your own GitHub account.

**Steps:**
1. Go to [github.com/axsddlr/vlrggapi](https://github.com/axsddlr/vlrggapi)
2. Click the **Fork** button (top-right)
3. Select your personal account as the destination

**Outcome:** You now own a copy at `github.com/<your-username>/vlrggapi`

---

## Item 2 — Deploy vlrggapi to Render (free tier)

**What:** Host the data scraper as a live web service so the frontend can call it.

**Steps:**
1. Go to [render.com](https://render.com) → sign up (free, use GitHub login)
2. Click **New → Web Service**
3. Connect your forked `vlrggapi` repo
4. Set these fields:
   - **Runtime:** Python
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Instance Type:** Free
5. Click **Deploy**

**Outcome:** A live URL like `https://vlrggapi-xxxx.onrender.com`  
**Hand back:** Share this URL — it goes into Item 3.

---

## Item 3 — Create `frontend/.env.local`

**What:** Create the local environment file so the frontend points to your deployed API.

**Steps:**
1. In your project, create the file `frontend/.env.local`
2. Add exactly this line (replace with your Render URL from Item 2):

```env
VLR_API_URL=https://vlrggapi-xxxx.onrender.com
```

**Outcome:** `npm run dev` now pulls live VLR.gg data instead of mock data.

---

## Item 4 — Create a GitHub repository for this project

**What:** Push the entire `test_vlr_gg` project to GitHub so it can be deployed and version-controlled.

**Steps:**
1. Go to [github.com/new](https://github.com/new)
2. Name it `vlr-better` (or whatever you prefer) — set it to **Private**
3. Open your terminal in `D:\personal\test_vlr_gg` and run:

```bash
git init
git add .
git commit -m "Initial commit — matches feed MVP"
git remote add origin https://github.com/<your-username>/vlr-better.git
git push -u origin main
```

**Outcome:** Code is on GitHub and ready for Vercel to connect to.

---

## Item 5 — Create a Vercel account

**What:** Sign up for Vercel — the free hosting platform for the Next.js frontend.

**Steps:**
1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** → choose **Continue with GitHub**
3. Authorize Vercel to access your GitHub

**Outcome:** Vercel account exists and is linked to your GitHub.

---

## Item 6 — Install Vercel CLI and log in

**What:** Install the Vercel command-line tool so you can deploy from your terminal.

**Steps:**
1. Open a terminal and run:

```bash
npm install -g vercel
```

2. Then log in:

```bash
vercel login
```

3. Choose **Continue with GitHub** and authorize in the browser.

**Outcome:** Running `vercel` in any folder deploys it.

---

## Item 7 — Deploy the frontend to Vercel

**What:** Get the frontend live on a public URL.

**Steps:**
1. Open a terminal inside the `frontend/` folder
2. Run:

```bash
vercel
```

3. Answer the prompts:
   - **Set up and deploy?** → Yes
   - **Which scope?** → your account
   - **Link to existing project?** → No
   - **Project name?** → `vlr-better-frontend` (or anything)
   - **In which directory is your code?** → `./` (current)
4. Wait for deployment to complete

**Outcome:** A live URL like `https://vlr-better-frontend.vercel.app`

---

## Item 8 — Add `VLR_API_URL` to Vercel environment variables

**What:** The deployed Vercel app needs the same env var you set in `.env.local` — Vercel doesn't read that file in production.

**Steps:**
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click your project → **Settings → Environment Variables**
3. Click **Add New**:
   - **Key:** `VLR_API_URL`
   - **Value:** `https://vlrggapi-xxxx.onrender.com` (your Render URL from Item 2)
   - **Environments:** check Production, Preview, Development
4. Click **Save**
5. Go to **Deployments → Redeploy** to apply it

**Outcome:** Live Vercel URL now shows real VLR.gg data.

---

## Item 9 — Create a Neon PostgreSQL account and project

**What:** Set up the free database we'll use when we start storing match history and player data.

**Steps:**
1. Go to [neon.tech](https://neon.tech) → **Sign Up** (free, use GitHub login)
2. Click **Create Project**
   - **Project name:** `vlr-better`
   - **Region:** choose closest to you
   - **PostgreSQL version:** 16
3. Click **Create Project**
4. On the dashboard, copy the **Connection string** — it looks like:
   `postgresql://user:password@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require`

**Outcome:** A free PostgreSQL database ready to use.  
**Hand back:** Save the connection string — needed for the next dev session.

---

## Item 10 — Create an Upstash account and Redis database

**What:** Set up the free Redis instance used for caching live match data and leaderboards.

**Steps:**
1. Go to [upstash.com](https://upstash.com) → **Sign Up** (free, use GitHub login)
2. Click **Create Database**
   - **Name:** `vlr-better-cache`
   - **Type:** Regional
   - **Region:** choose closest to you
   - **Enable TLS:** Yes
3. Click **Create**
4. On the database page, copy both:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

**Outcome:** A free Redis cache ready to use.  
**Hand back:** Save both values — needed for the next dev session.

---

## Summary

| # | Action | Where | Outcome |
|---|---|---|---|
| 1 | Fork vlrggapi | GitHub | Your own copy of the scraper |
| 2 | Deploy vlrggapi | Render.com | Live data API URL |
| 3 | Create `.env.local` | Your machine | Local dev uses real data |
| 4 | Push project to GitHub | GitHub | Version control + deploy source |
| 5 | Create Vercel account | Vercel.com | Hosting account ready |
| 6 | Install + login Vercel CLI | Terminal | Can deploy from terminal |
| 7 | Deploy frontend | Terminal → Vercel | Live public URL |
| 8 | Add env var to Vercel | Vercel dashboard | Production uses real data |
| 9 | Create Neon DB | Neon.tech | Free PostgreSQL ready |
| 10 | Create Upstash Redis | Upstash.com | Free Redis cache ready |

Once all 10 are done, bring back:
- Your Render URL (Item 2)
- Your Vercel URL (Item 7)
- Your Neon connection string (Item 9)
- Your Upstash URL + Token (Item 10)

Next dev session will wire all of these up and start building the match detail page.

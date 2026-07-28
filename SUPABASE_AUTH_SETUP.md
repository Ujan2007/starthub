# Supabase Google Authentication Setup Guide

This guide walks you through enabling Google Sign-In for your Supabase project.

## Error You're Fixing

```
{"code":400,"error_code":"validation_failed","msg":"Unsupported provider: provider is not enabled"}
```

This error occurs because the Google OAuth provider has **not been enabled** in your
Supabase project's Authentication settings.

## Prerequisites

- A Supabase project (yours: `reehfmabxntelcjuasfs`)
- A Google account with access to Google Cloud Console

---

## Step 1: Create a Google OAuth Client

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project (or create a new one).
3. Navigate to **APIs & Services → Credentials**.
4. Click **Create Credentials → OAuth client ID**.
5. Choose **Application type: Web application**.
6. Give it a name (e.g., "Reality Check - Supabase Auth").
7. Under **Authorized redirect URIs**, add:
   ```
   https://reehfmabxntelcjuasfs.supabase.co/auth/v1/callback
   ```
8. Click **Create**.
9. Copy the **Client ID** and **Client secret** — you'll need them in Step 3.

> **Tip:** If you don't see the "Client secret", click the download icon or go to
> the credentials list and click on your OAuth client to view it.

---

## Step 2: Add Redirect URLs in Supabase

1. Go to [Supabase Dashboard](https://app.supabase.com/) → your project.
2. Navigate to **Authentication → URL Configuration**.
3. Under **Redirect URLs**, add:
   ```
   http://localhost:5173
   ```
   (Add your production URL too, e.g., `https://yourdomain.com`)
4. Click **Save**.

---

## Step 3: Enable Google Provider in Supabase

1. In the Supabase Dashboard, go to **Authentication → Providers**.
2. Scroll down to **Google** (under "External OAuth Providers").
3. Toggle **Enable** to ON.
4. Paste the **Client ID** and **Client Secret** from Step 1.
5. Click **Save**.

---

## Step 4: Verify

1. Start your dev server:
   ```bash
   npm run dev
   ```
2. Open the app in your browser.
3. Click **Sign up** or **Log in**.
4. Click **Continue with Google** / **Sign up with Google**.
5. You should be redirected to Google's consent screen.
6. After granting permission, you'll be redirected back to the app and logged in.

---

## How the Code Works

The `signInWithGoogle()` function in `src/lib/supabase.ts`:

1. Calls `supabase.auth.signInWithOAuth({ provider: "google", ... })`
2. Receives an OAuth authorization URL in the response (`data.url`)
3. Redirects the browser to that URL using `window.location.assign(data.url)`
4. After Google authenticates the user, they're redirected back to the
   `redirectTo` URL (your app's origin)
5. Supabase automatically establishes the session (stored in localStorage)
6. The `onAuthStateChange` listener in `Navbar.tsx` fires and updates the UI

---

## Troubleshooting

### "Unsupported provider: provider is not enabled"
- Google provider is not enabled in Supabase → Complete Step 3.

### Redirect loop or "Invalid redirect URI"
- The Google OAuth client's redirect URI must match exactly:
  `https://reehfmabxntelcjuasfs.supabase.co/auth/v1/callback`
- The redirect URL in Supabase must match your app's origin.

### "Sign in failed" after Google redirect
- Make sure the Google OAuth client is published (not in "Testing" mode with
  restricted test users, unless your Google account is added as a test user).
- For production, you may need to verify your app with Google.

# Clear Skin Reset — auto-save + access gate

## What this version does
- Saves tracker progress automatically with browser localStorage
- Saves selected plan settings automatically
- Includes a simple access-code gate

## Important
This is **not a fully secure paywall**. It is a lightweight lock screen.
For a real paywall, use Gumroad, Lemon Squeezy, Shopify, Memberstack, or Outseta.

## Vercel setup
1. Upload this folder to Vercel.
2. In Project Settings > Environment Variables, add:
   - Name: NEXT_PUBLIC_ACCESS_CODE
   - Value: your chosen customer access code
3. Redeploy the site.

If you do not set an environment variable, the default code is:
CLEARSKIN

## How auto-save works
Progress saves automatically in the user's browser on the same device/browser.

## Resetting
- The user can click Reset Tracker to clear entries.
- The user can click Lock Product to relock the site on that browser.
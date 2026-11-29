# 🚀 One-time setup: GitHub deploys the Google scripts for you

After this, every change pushed to `hold-the-hill/HoldTheHill.gs` or `tournament-script/SmallBallTournament.gs` goes live by itself: the code goes into Apps Script, a new version is made, and the existing web app deployment moves onto it (same URL, so the bot keeps working). No pasting, no Deploy dialog. You can also run it by hand: **GitHub → Actions → Deploy Apps Script → Run workflow**.

It uses Google's Apps Script API with a login token for the Google account that **owns the scripts**. If the two scripts are on different accounts, make one token per account (step 4).

## How it's set up now (Nov 29, 2026)
- **Tournament Central** is owned by **benton@turf2050.com** → secret `GAS_REFRESH_TOKEN`.
- **Hold the Hill** is owned by **bphodges@gmail.com** (Gmail) → secret `HILL_REFRESH_TOKEN`. Google only lets the owner's own account deploy a script, which is why the Hill needs its own token.
- The Google Cloud project is **sbtc-deploy** (on turf2050), app **SBTC Deploy**, user type **External**.
- ⚠️ While the app is in **Testing**, the Gmail token **expires after 7 days** (about Dec 6). Fix it for good: Google Auth Platform → **Branding** (fill in what's missing) → **Audience → Publish app** → make a new Gmail token in the OAuth Playground → update the `HILL_REFRESH_TOKEN` secret. Tokens made after publishing don't expire. If the Hill deploy fails with `invalid_grant`, this is why.
- Paste mistakes the deploy now forgives: stray spaces, line breaks and quotes around secrets.

## 1. Turn on the Apps Script API (each owning account)
Go to **script.google.com/home/usersettings** (signed in as the owner) and switch **Google Apps Script API** to **On**.

## 2. A Google Cloud project with a login client
In **console.cloud.google.com**, signed in as the owner:
1. Create a project (top bar → project picker → **New project**), e.g. `sbtc-deploy`.
2. **APIs & Services → Library** → search **Apps Script API** → **Enable**.
3. **APIs & Services → OAuth consent screen** → set it up. Pick **Internal** (business/Workspace account: tokens never expire). Give it an app name and your email.
4. **APIs & Services → Credentials → Create credentials → OAuth client ID** → type **Web application** → under **Authorized redirect URIs** add `https://developers.google.com/oauthplayground` → **Create**. Keep the **Client ID** and **Client secret** handy.

## 3. Get the login token (OAuth Playground)
1. Open **developers.google.com/oauthplayground**.
2. Click ⚙️ (top right) → tick **Use your own OAuth credentials** → paste the Client ID and Client secret.
3. In **Input your own scopes** (bottom of the left panel) paste:
   `https://www.googleapis.com/auth/script.projects https://www.googleapis.com/auth/script.deployments`
   → **Authorize APIs** → sign in as the script owner → Allow.
4. Click **Exchange authorization code for tokens** and copy the **Refresh token**.

## 4. Put it in GitHub
Repo **slipnsliders/smallball-tools → Settings → Secrets and variables → Actions**.

**Secrets** (tab "Secrets" → New repository secret):
| Name | Value |
|---|---|
| `GAS_CLIENT_ID` | the Client ID |
| `GAS_CLIENT_SECRET` | the Client secret |
| `GAS_REFRESH_TOKEN` | the refresh token |
| `HILL_REFRESH_TOKEN` *(only if the Hill is on a different account)* | that account's refresh token |
| `TOURNEY_REFRESH_TOKEN` *(only if the tournament script is on a different account)* | that account's refresh token |

**Variables** (tab "Variables" → New repository variable):
| Name | Where to find it |
|---|---|
| `HILL_SCRIPT_ID` | The Hill's Apps Script URL: `script.google.com/…/projects/`**`THIS PART`**`/edit` |
| `HILL_DEPLOYMENT_ID` | The Hill web app URL (Cloudflare worker → Settings → Variables → `HILL_URL`): `script.google.com/macros/s/`**`THIS PART`**`/exec` |
| `TOURNEY_SCRIPT_ID` | Same as above, from the tournament script's URL |
| `TOURNEY_DEPLOYMENT_ID` | From the worker's tournament URL (`TOURNEY_URL`), the part between `/s/` and `/exec` |

## 5. Try it
**GitHub → Actions → Deploy Apps Script → Run workflow → both**. Each step prints ✅ code saved and 🚀 deployment moved (or a ❌ line saying what's wrong).

The pasted code in Apps Script gets replaced by what's on GitHub, so from now on make changes on GitHub (or ask Claude), not in the Apps Script editor.

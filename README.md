# Create A Quiz

An open-source, self-hostable, **Kahoot-style live quiz** app. Players join from their
phones, a host drives the quiz live, and everything is projected on a big screen. It ships
with **8 question types** (multiple choice, true/false, estimation, "who said it", mystery
photo, great debate, audience poll and prediction) and is **fully reskinnable** — change a
handful of values to make it your own (see [Theming](#theming)).

---

## Stack

- **Framework**: SvelteKit (Svelte 5) + `adapter-cloudflare`
- **Styling**: Tailwind CSS v4 (custom design tokens, no UI library)
- **Backend**: Supabase (PostgreSQL + Realtime + Auth + Storage)
- **Deployment**: Cloudflare Pages

---

## Local development

```sh
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

There's a `/dev` route that renders the UI against the bundled mock data (no Supabase
needed) if you just want to look around.

---

## Environment variables

| Variable | Visibility | Required | Description |
|---|---|---|---|
| `PUBLIC_SUPABASE_URL` | Client + server | Yes | Project URL — `https://<ref>.supabase.co` |
| `PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Client + server | Yes | Public anon key (Supabase's newer name for the "anon key") |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server only** | Yes | Service-role key — **PRIVATE, never exposed to the client** |

Find these in the Supabase dashboard → **Project Settings → API**. The service-role key is
only used in the server-side `/api` routes (via `$env/static/private`) and never reaches the
client bundle.

`.env.local` is gitignored. Never commit your keys.

---

## Deploying on Cloudflare Pages

### 1. Create the Cloudflare Pages project

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create**.
2. Connect your GitHub repo (or use Direct Upload).
3. Build settings:
   - **Framework preset**: SvelteKit
   - **Build command**: `npm run build`
   - **Build output directory**: `.svelte-kit/cloudflare`

### 2. Configure environment variables

In the Cloudflare Pages dashboard: **Settings → Environment variables**. Add for
**Production** (and **Preview** if desired):

| Variable | Type | Value |
|---|---|---|
| `PUBLIC_SUPABASE_URL` | Plaintext | `https://xxxx.supabase.co` |
| `PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Plaintext | `eyJ…` (anon key) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Secret** | `eyJ…` (service_role) |

Set `SUPABASE_SERVICE_ROLE_KEY` to type **Secret** so its value is encrypted and hidden
after saving.

### 3. Create the admin account (Supabase Auth)

The `/admin` interface is protected by Supabase Auth (email + password). There is no public
sign-up. In the Supabase dashboard → **Authentication → Users → Add user**, create the
single creator account.

### 4. Apply the database schema

```sh
# Via the Supabase CLI
npx supabase db push

# …or paste supabase/migrations/0001_init.sql into:
# Supabase dashboard → SQL Editor → New query → Run
```

Then apply the realtime migration (`supabase/migrations/0002_realtime_players_rls.sql`) and
load the demo data:

```sh
npx supabase db seed   # uses supabase/seed.sql
```

### 5. Verify

After a push to `main`, Cloudflare Pages builds automatically. Check **Pages → Deployments**,
then open the generated URL and test `/play`, `/screen`, `/host/pin` and `/admin/login`.

---

## Edge compatibility (Cloudflare Workers)

All server routes (`/api/**`, `hooks.server.ts`, form actions) run on **Cloudflare Workers**
(V8 isolates), not Node.js:

- No `node:*` imports (`fs`, `crypto`, `path`, `Buffer`) in server code.
- `@supabase/supabase-js` v2 uses the native Fetch API, available in Workers.
- `@supabase/ssr` is designed for edge environments.
- `Date`, `Math`, `Set`, `Map`, `Promise`, `crypto.randomUUID()` are standard Web APIs.

---

## Architecture

```
src/
├── lib/
│   ├── brand.ts            # branding config (see Theming)
│   ├── types.ts            # TS types — source of truth
│   ├── supabaseClient.ts   # browser Supabase client
│   ├── mock/               # demo data (used by /dev)
│   ├── data/               # Supabase data-access layer
│   ├── state/              # Svelte 5 runes reactive state
│   └── components/         # shared components
└── routes/
    ├── admin/              # quiz creator (Supabase Auth protected)
    ├── host/               # live host (PIN protected)
    ├── screen/             # projected big screen (public)
    ├── play/               # player interface (public)
    ├── api/
    │   ├── session/next/   # POST — state transition
    │   ├── session/reveal/ # POST — score + reveal
    │   └── answers/submit/ # POST — record an answer
    └── dev/                # component showcase (development)
```

The full PostgreSQL schema lives in `supabase/migrations/0001_init.sql`: 3 enums, 6 tables,
indexes, Row Level Security (public read, player inserts, session writes via service role),
realtime on `sessions`/`answers`/`players`, and a public `quiz-images` storage bucket.

---

## Theming

The whole app is reskinnable by editing **three things** — no component changes required:

1. **`src/routes/layout.css`** — the `@theme` block is the single source of truth for the
   palette. Change these ~13 hex values to recolour everything (Tailwind utilities like
   `bg-brand`, `text-on-brand` and the inline `var(--brand)` references all derive from them):

   ```css
   @theme {
     --color-brand:        #2D4A35;  /* primary brand colour      */
     --color-brand-deep:   #243B2A;  /* darker brand shade        */
     --color-brand-deeper: #1C2F21;  /* darkest brand shade       */
     --color-brand-soft:   #8FA882;  /* muted/secondary brand     */
     --color-brand-soft-2: #A8BD9C;  /* lighter muted brand       */
     --color-brand-tint:   #DCE5D4;  /* faint brand wash          */
     --color-surface:      #F5F2EB;  /* page background           */
     --color-surface-2:    #EDE8DF;  /* raised surface background */
     --color-accent:       #C9A96E;  /* accent / highlight        */
     --color-accent-soft:  #D9BE8B;  /* lighter accent            */
     --color-accent-deep:  #A8854B;  /* darker accent             */
     --color-on-brand:     #F2EFE7;  /* text/icons on brand bg    */
     /* --color-true / --color-false: correct/incorrect answer hues */
   }
   ```

   The `:root` block below `@theme` only *references* these tokens (`--brand: var(--color-brand)`),
   so there is nothing to keep in sync.

2. **`src/lib/brand.ts`** — product name, title, monogram letters and the session-code
   placeholder.

3. **The logo** — `static/logo-mask.png` (referenced by `brand.logoMask` and the `.monogram`
   CSS mask in `layout.css`).

### Ready-made palette presets

Drop one of these into the `@theme` block to retheme instantly:

| Token | Forest (default) | Midnight | Sunset |
|---|---|---|---|
| `--color-brand` | `#2D4A35` | `#1E2A4A` | `#6B2737` |
| `--color-brand-deep` | `#243B2A` | `#172139` | `#561E2C` |
| `--color-brand-deeper` | `#1C2F21` | `#10182B` | `#421722` |
| `--color-brand-soft` | `#8FA882` | `#7E8FB8` | `#C58A7A` |
| `--color-brand-tint` | `#DCE5D4` | `#D5DBEC` | `#EFD9D2` |
| `--color-surface` | `#F5F2EB` | `#F2F3F8` | `#F8F1EE` |
| `--color-surface-2` | `#EDE8DF` | `#E6E8F1` | `#EFE3DE` |
| `--color-accent` | `#C9A96E` | `#C9A96E` | `#D9A24E` |
| `--color-accent-deep` | `#A8854B` | `#A8854B` | `#B07A2E` |

---

## Useful commands

```sh
npm run dev          # development server
npm run build        # Cloudflare build
npm run preview      # preview the build
npm run check        # SvelteKit + Svelte type-check
npm run lint         # ESLint + Prettier
npm run format       # auto-format
```

---

## License

[MIT](./LICENSE).

Built with [Claude Code](https://claude.com/claude-code), and the design system was crafted
with [Claude](https://claude.ai).

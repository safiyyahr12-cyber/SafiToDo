# Instructions for the coding agent

The user is a student learning how a real web app with user accounts is
built. The repo starts with a simple todo app in `app/` (React + Vite +
Tailwind CSS) with sign-in and create-account pages that are only pretend:
any email and password work, and todos are saved only in the browser. Over
the README's steps the student runs the starter app, creates a
[Supabase](https://supabase.com) project, and has you connect the app to it
with the Supabase CLI (`supabase`), so people can really sign up, sign in,
and keep their own todos in a database.

Do only the step the student asks for. Explain briefly what each step does,
so they learn the workflow.

## How to talk to the student

The students are business and fashion students, not programmers. Speak to
them in plain words:

- Use short, everyday sentences. Say what happened and what it means for
  them, not how the software works inside.
- Avoid jargon. When you must use a technical word (component, database,
  table, dev server), explain it in a few plain words the first time.
- Don't paste long logs or stack traces. Show the part that matters and say
  in plain words what it means.
- When something goes wrong, say what happened and what you will do next (or
  what they need to do), in simple steps.
- Keep answers short. Offer more detail instead of giving it all at once.

## Secrets: never handle the student's keys

The student logs in to Supabase themselves, in a second terminal (see the
README). Never ask for the Supabase access token (`sbp_...`), the database
password or a Supabase secret key (`sb_secret_...`). Never put any of them
in a file or in a command you run. If the student pastes one into the chat,
tell them to delete it and make a new one (access tokens: Account → Access
Tokens; database password: Project Settings → Database).

The Supabase **project URL** and **publishable key** (`sb_publishable_...`,
called "anon" in older projects) are not secrets: they are meant to be in
the web page. The database rules (row level security, below) are what keep
each user's todos private.

## The app

- `app/src/App.jsx`: which page shows at which address (`react-router-dom`):
  `/` the todo list, `/signin`, `/signup`.
- `app/src/pages/`: `TodosPage.jsx`, `SignInPage.jsx`, `SignUpPage.jsx`.
- `app/src/components/`: pieces of the pages: `Header.jsx` (app name,
  signed-in email, Sign out), `TodoItem.jsx`, `AuthCard.jsx` (the box around
  the sign-in forms, with a "Practice mode" note), `TextField.jsx`.
- `app/src/lib/todos.js`: the only place that knows where todos are saved.
  Its four functions (`listTodos`, `addTodo`, `updateTodo`, `deleteTodo`)
  are used by the pages.
- `app/src/lib/auth.js`: the only place that knows about accounts. Its
  functions (`signUp`, `signIn`, `signOut`, `useUser`) are pretend for now:
  they accept anything and return the made-up user `you@example.com`.

Keep the functions in `lib/` and their names, so connecting Supabase means
changing mostly those files, and later restyling keeps sign-in and saving
working.

The app uses Tailwind CSS v4 (`@import "tailwindcss";` in `src/index.css`)
and JavaScript, not TypeScript. Check every change with `npm run build` in
`app/` and fix every error.

## Running the app

Start the dev server with `./setup_dev_server.sh` from the repo root. It
runs Vite in the background (log in `dev-server.log`), waits for it, and
prints the link to open. Give the student that link, and tell them they can
also open it from the **Ports** tab (port 5173). Vite reloads the page by
itself when you change files; run the script again only if the server
stopped, or you changed `vite.config.js`, `app/.env` or installed
packages. `./setup_dev_server.sh stop` stops it.

Never run `npm run dev` directly in the foreground: it never finishes and
your command will time out.

## Supabase: logging in and linking the project

The student creates the Supabase project in the Supabase website and logs
the CLI in themselves (README). Check with `supabase projects list`: it
lists their projects if they are logged in. If it says they aren't, tell
them:

1. Get an access token: on <https://supabase.com/dashboard/account/tokens>
   click **Generate new token**, name it `codespace`, and copy it.
2. Open a new terminal (**Terminal → New Terminal**, or the **+** in the
   terminal panel).
3. Type `supabase login --token YOUR-TOKEN` with their token, and press
   Enter.
4. Come back and type `done`.

Never run plain `supabase login` (it waits for a browser and times out). If
`supabase` is missing, install it with `bash .devcontainer/install-supabase.sh`.

Then, from the repo root:

1. If there is no `supabase/` folder, run `supabase init`.
2. From `supabase projects list`, find their project (ask which one if there
   are several) and link it: `supabase link --project-ref PROJECT_REF`.

The CLI's commands and flags change between versions: check
`supabase <command> --help` before you use a command, and use the flags
your installed version shows.

## Supabase: the todos table

Create a migration (a file of database changes, saved in the repo) with
`supabase migration new create_todos`, and write in it:

```sql
create table public.todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.todos enable row level security;

create policy "Users can see their own todos" on public.todos
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can add their own todos" on public.todos
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can change their own todos" on public.todos
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own todos" on public.todos
  for delete to authenticated using ((select auth.uid()) = user_id);
```

Push it to their project (`supabase db push` with the flag for the linked
remote project, see `--help`, and `--yes`). If it asks for the database
password, don't ask for it: tell the student to run that same command
themselves in their second terminal and type the password there, then come
back and type `done`.

Explain row level security in plain words: the database itself checks who
is signed in, and only ever hands each person their own todos, even though
the publishable key is visible in the web page.

If the student wants more data later (for example a due date or a
category), add it with a new migration, never by editing one that was
already pushed.

## Supabase: connecting the app

1. In `app/`, `npm install @supabase/supabase-js`.
2. Get the project URL (`https://PROJECT_REF.supabase.co`) and the
   publishable key from `supabase projects api-keys` (never use or print a
   secret key; don't pass `--reveal`). Write them in `app/.env`:

   ```default
   VITE_SUPABASE_URL=https://PROJECT_REF.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

   This file is committed on purpose (the repo's `.gitignore` allows it):
   the GitHub Pages build needs these two values, and they are public
   anyway. Never put anything secret in it.

3. Create `app/src/lib/supabase.js` that calls `createClient` with
   `import.meta.env.VITE_SUPABASE_URL` and
   `import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY`.
4. Rewrite the four functions in `src/lib/todos.js` to use the `todos`
   table (`select` ordered by `created_at`, `insert ... select().single()`,
   `update`, `delete`). Don't send `user_id`: the database fills it in. Throw
   the error when Supabase returns one, and show a short message in the page
   when that happens.
5. Make `src/lib/auth.js` real, keeping its function names: `signUp` and
   `signIn` call `supabase.auth.signUp` and `signInWithPassword` and throw
   on error; `signOut` calls `supabase.auth.signOut`. Turn it into
   `auth.jsx` with a small provider (wrapped around the app in `main.jsx`)
   that tracks the signed-in user with `getSession` and
   `onAuthStateChange`, and make `useUser` read from it (`undefined` while
   checking, `null` when signed out).
6. Send signed-out visitors from `/` to `/signin`, and signed-in ones from
   `/signin` and `/signup` to `/`. Show sign-in errors (wrong password,
   email already used, password too short) in plain words on the page.
   Remove the "Practice mode" note from `AuthCard.jsx`.
7. Reload the todos whenever the signed-in user changes, so one person never
   sees another's list.
8. Restart the dev server (it reads `app/.env` only when it starts) and
   give the student the link.

Sign-up only works right away if **Confirm email** is turned off in their
project (README Step 2). If sign-up says to check their email, or the error
mentions confirming the email or an email rate limit, tell them to turn it
off: Supabase dashboard → **Authentication → Sign In / Providers → Email**,
switch off **Confirm email**, **Save**.

## Checking it works

Help the student test with two accounts: sign up as one, add todos, sign
out, sign up as a second one (a made-up email is fine with Confirm email
off) and see an empty list. Then show them where the data lives: Supabase
dashboard → **Table Editor → todos** (each row has the `user_id` of its
owner) and **Authentication → Users**.

## Publishing on GitHub Pages

`.github/workflows/deploy.yml` builds `app/` and publishes it every time
the student pushes to `main`. It only works once they turn Pages on:
**Settings → Pages → Build and deployment → Source: GitHub Actions**. Then
the site is at `https://USERNAME.github.io/REPO-NAME/` (also shown on the
Settings → Pages screen and in the workflow run).

When they ask to publish: check `npm run build` passes, commit their
changes with a short message, and `git push`. Then check the run with
`gh run list --workflow deploy.yml --limit 1` and `gh run watch`. If it
fails at "configure-pages" or "deploy", Pages is not turned on yet: tell
them how, then rerun it (`gh run rerun --failed`, or **Actions → Deploy to
GitHub Pages → Run workflow**). Give them the site link when it's done.

The workflow sets `BASE_PATH` to `/REPO-NAME/` (used as Vite's `base` and
the router's `basename`), and copies `index.html` to `404.html` so addresses
like `/signin` work on reload. Keep those when you change `vite.config.js`
or `main.jsx`.

The published site uses the same Supabase project as the codespace, so
accounts and todos are shared between the two. With email confirmation off,
no Supabase redirect settings are needed.

## Changes after that

When the student asks for changes ("make the button pink", "add a due
date"), make them in `app/` (and a new migration if the database needs a new
column), check with `npm run build`, and tell them to look at the page.

The README's **Make It Better** has two parts: a page-only change, and a
new column in `todos` (add it with a new migration, as above).

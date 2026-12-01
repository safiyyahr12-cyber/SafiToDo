# Supabase Codespace

Turn a simple todo app into a real web app with user accounts. The app
already has sign-in pages, but they are only pretend. You create a
[Supabase](https://supabase.com) database, and an AI agent connects the app
to it, so people can sign up, sign in, and keep their own todo list.

The app is made with React, Vite and Tailwind CSS, and runs right here in
the codespace.

## Before you start

Sign up for a free Supabase account at <https://supabase.com> (signing in
with GitHub is easiest).

Click **Code → Codespaces → Create codespace on main** on this repo, and
start your agent in the terminal.

Copy each prompt below into the agent and press **Enter**. Read what the
agent says before you go on. If the agent asks to install something or run
a command, allow it.

## Step 1: Run the Starter App

Paste this to your agent:

```default
Start the todo app and give me the link. Then explain in a few sentences how the app is put together and where it saves my todos.
```

Open the link (or the **Ports** tab, port **5173**). Click **Sign out**, try
the **Sign in** and **Create an account** pages, and add a few todos.

Notice what's pretend: any email and password work, everyone is shown as
`you@example.com`, and the todos are saved only in this browser. Open the
link in a different browser and the list is empty. By the end, every person
will have a real account and their own list, saved in a database.

## Step 2: Make a Supabase Project

1. On <https://supabase.com/dashboard>, click **New project**. Give it a
   name (for example `todo-app`), make up a **database password** and save
   it somewhere safe (you may need it later), pick a region near you, and
   click **Create new project**. Wait a minute or two while it starts.
2. Turn off email confirmation, so people can sign in right after they sign
   up: go to **Authentication → Sign In / Providers → Email**, switch off
   **Confirm email**, and click **Save**. (A real app would keep it on and
   send people an email to confirm.)

## Step 3: Log In to Supabase

The codespace uses the **Supabase CLI** (a tool you type commands into) to
set up your database. It logs in with an **access token**: a long secret
code that lets it use your Supabase account.

1. **Get your access token.** Go to
   <https://supabase.com/dashboard/account/tokens>, click **Generate new
   token**, name it `codespace`, and copy it.
2. **Open a second terminal**: click **Terminal → New Terminal** (or the
   **+** in the terminal panel). Use this terminal, not the agent, so your
   token stays private.
3. Type this, with your token in place of `YOUR-TOKEN`, and press **Enter**:

   ```default
   supabase login --token YOUR-TOKEN
   ```

4. Go back to the agent's terminal.

Never paste the token or your database password into the agent's chat or
into any file in this repo. Anyone with them can use your Supabase account.

## Step 4: Add the Database and Real Accounts

Paste this to your agent:

```default
Check that I'm logged in to Supabase and link my Supabase project to this codespace.
```

Paste this to your agent:

```default
Create a todos table in my Supabase database where each user can only see and change their own todos. Explain what you did in plain words.
```

Paste this to your agent:

```default
Connect the app to Supabase: make sign up, sign in and sign out really work with email and password, and save each user's todos in the todos table. Then give me the link.
```

## Step 5: Try It

1. Create an account and add some todos.
2. Sign out, create a second account (a made-up email like
   `test2@example.com` is fine), and check that its list is empty.
3. Sign back in as the first account: your todos are still there.
4. See where your data lives: in the Supabase dashboard open **Table Editor
   → todos** (every row has the `user_id` of the person it belongs to) and
   **Authentication → Users**.

Paste this to your agent:

```default
Explain how my app keeps each person's todos private, even though anyone can see the app's code in their browser.
```

## Step 6: Put It on the Web

Your repo can publish the app as a website with **GitHub Pages**, so anyone
can open it, sign up and keep a todo list.

1. Turn it on (once): in your repo on GitHub, go to **Settings → Pages**,
   and under **Build and deployment → Source** choose **GitHub Actions**.
2. Paste this to your agent:

   ```default
   Save my changes, push them to GitHub, and tell me when my website is published and its link.
   ```

Your site is at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`. After
this, every push to GitHub publishes the newest version by itself.

The website uses the same Supabase database as the app in your codespace,
so the same accounts work in both.

## Make It Better

Pick **one feature from Part 1** and **one from Part 2**.
Give each prompt to the agent. The page in the browser updates by itself
after each change. Try each feature before you go on to the next part.

**Part 1: Change the Page**

- Feature 1: Filter buttons (All, Active, Done)
- Feature 2: Clear completed
- Feature 3: Edit a todo

**Part 2: Add a Column to the Todos Table**

- Feature 4: Due date
- Feature 5: Priority

### Part 1: Change the Page

These change only the app. The database stays the same. Pick one:

**Feature 1: Filter buttons**

Paste this to your agent:

```default
Add All, Active and Done buttons above the list so I can show only some of my todos.
```

**Feature 2: Clear completed**

Paste this to your agent:

```default
Add a Clear completed button that deletes all my finished todos.
```

**Feature 3: Edit a todo**

Paste this to your agent:

```default
Let me double-click a todo to change its text, and save the change.
```

### Part 2: Add a Column to the Todos Table

These need a new column in the `todos` table. Pick one:

**Feature 4: Due date**

Paste this to your agent:

```default
Add a due date to each todo, and show overdue todos in red.
```

**Feature 5: Priority**

Paste this to your agent:

```default
Add a priority (Low, Medium or High) to each todo, show it as a colored label, and put High priority todos first.
```

Afterwards, open **Table Editor → todos** in the Supabase dashboard and find
the new column.

### Publish Your Changes

Paste this to your agent:

```default
Save my changes, push them to GitHub, and tell me when my website is updated.
```

Open your website and check that both features work there too.

## Running the App Again

If you come back to the codespace later, start the app with:

```default
./setup_dev_server.sh
```

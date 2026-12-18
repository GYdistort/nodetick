# NodeTick 🐘

[中文](README.md) | English

**A self-hosted, TickTick-compatible task server that runs on Cloudflare, with a web app and a command-line tool.**

What [NodeWarden](https://github.com/shuaiplus/nodewarden) is to Bitwarden, NodeTick is to TickTick: your tasks, lists, habits and focus data live in your own Cloudflare account.

- **TickTick Open API v1 compatible**: implements the core endpoints used by the official [ticktick-cli](https://www.npmjs.com/package/@ticktick/ticktick-cli), plus extensions such as a trash and countdown writes
- **Web app included**: a TickTick-style React app covering tasks, calendar, Eisenhower Matrix, habits, focus, countdowns and browser push notifications
- **Companion CLI**: `nodetick` mirrors the official CLI's commands and can point at your own server
- **No ops**: built on Workers + D1, so there are no servers or databases to look after and no bandwidth fees; the free plan is enough

![NodeTick web app: smart lists, tasks grouped by date, and task details with a rich-text description](docs/screenshots/tasks.png)

[Features](#features) · [Architecture](#architecture) · [Deployment](#deployment) · [CLI](#cli) · [API](#api) · [Security model](#security-model) · [Local development](#local-development) · [Roadmap](#roadmap)

## Features

- **Tasks**: smart lists (All / Today / Tomorrow / Next 7 Days / Inbox), lists and groups, tags (one level of sub-tags; a parent tag's page also lists its sub-tags' tasks), filters; list / Kanban / timeline views (the timeline lists undated tasks underneath; click one to give it a date); Kanban columns can be renamed, deleted and quick-added to; pinning and bulk actions; Completed, Abandoned and Trash (soft delete; restore or delete permanently)
- **Search**: every word has to match the title, description, a subtask or a tag (`#tag` matches tags only); hits are highlighted, with the description or subtask they came from; multi-select filters for list, tag, date (today / tomorrow / this week / next 7 days / this month / overdue / no date / custom), priority, type (task / note) and status (open / completed / won't do); recent searches; save the keywords and filters as a filter in one step
- **Calendar**: Year / Month / Week / Day / Schedule / 3-day / 2-week views and a mini month calendar; drag to reschedule, or click the `+` in a cell to create a task on that date
- **Eisenhower Matrix**: sorts tasks into four quadrants by priority
- **Habits**: every day, chosen weekdays, N days a week, N days a month or every N days, with start date and duration; count habits record each check-in separately (undo, edit); Morning / Afternoon / Night / Others sections, encouragement, archive and permanent delete; the detail panel shows a month calendar, current and longest streaks, monthly rate, amounts, a yearly heatmap, a monthly trend and the check-in log; Today lists only habits due today, and reminders go out only on those days
- **Focus**: Pomodoro and stopwatch timers that keep running across page changes and reloads, with progress in the side rail; short and long breaks, auto-start, an end-of-session chime (plus a notification when the tab is in the background) and white noise; start focusing from a task's menu, and see a task's total focus time in its details; a complete record history you can edit, delete and backfill; daily / weekly / monthly / yearly stats with change from the previous period, trends, task and list rankings, best focus hours and a yearly heat map
- **Countdowns**: five card styles (classic, solid, calendar, soft, ring), a color palette and emoji icons, shown as days or years/months/days; Chinese lunar dates (leap months included) with lunar yearly repeats for birthdays and festivals; monthly and yearly repeats (a 29th–31st falls on a short month's last day, Feb 29 on Feb 28 in common years); reminders on the day and 1, 2 or 3 days, 1 week or 1 month before, at their own time; a detail panel with weekday, lunar date, age or anniversary count, a y/m/d interval and an editable note; pin, archive and restore; sort by date, custom order (drag) or creation; card or list view; group by type; optionally shown as all-day entries in the calendar
- **Statistics**: the **Statistics** page in the avatar menu shows, for the last 7 days / 30 days / 12 weeks / 12 months, completed tasks (compared with the previous period), the completion rate of tasks due, the on-time rate and what is overdue now; a completion trend, a year of completions as a calendar heat map, and breakdowns by list, tag, priority, weekday and time of day; narrow it to one list, and switch any chart to a table
- **Summary**: turns a period's tasks into an editable Markdown document for daily, weekly or yearly reports. Pick today / tomorrow / yesterday / this, next or last week / this or last month / this or last year or a custom range, and filter by list, status (completed / in progress / incomplete / won't do), priority and tag; group by status, list, completion date, task date, tag or priority; each line can show the status, progress, completion date, task date, parent task, tags, focus time, list and details (description and subtasks); optionally add the next period's tasks. Save the settings as templates and switch in one click; edits to the document are saved as you type, follow you to other devices, and can be regenerated from the tasks at any time. Copy it (formatting survives pasting into documents), save it as a PDF, an image or a note in a list, email it, or use the system share sheet on phones
- **Notifications**: Web Push reminders for tasks, habits and countdowns; switched on per device, so turning them off on one device leaves the others alone; push text follows each device's UI language (Chinese / English); per-category switches, a reminder time for all-day items, a daily digest (one push a day with today's tasks and the overdue count) and test notifications; clicking a notification opens the task (requires [enabling browser notifications](#enable-browser-notifications-optional) first)
- **Account & data**: change your password; admins add and delete users and reset passwords on the **User management** page; JSON backup and restore; import lists, folders, Kanban columns and tasks from a TickTick backup (see [Migrating from TickTick](#migrating-from-ticktick)); import lists and tasks from Microsoft To Do (uses a shared Microsoft app by default; see [Microsoft To Do import](#microsoft-to-do-import)); a calendar subscription link (ICS, works with Google Calendar, Apple Calendar and others); API token management
- **General**: keyboard shortcuts (`N` adds a task, `/` searches, `G` plus a letter jumps to Today, Calendar, Habits and other views; press `?` for the full list); Chinese and English UI (follows the browser language; switch it from the avatar menu); Blue / Violet / Green / Dark themes; hide the feature modules and smart lists you don't use in Settings; on phones and other narrow screens, the task sidebar moves into a drawer and task details open full-screen

| Calendar | Eisenhower Matrix |
| :---: | :---: |
| ![Calendar month view: tasks and countdowns laid out by date](docs/screenshots/calendar.png) | ![Eisenhower Matrix: tasks grouped by priority](docs/screenshots/matrix.png) |
| **Kanban** | **Summary** |
| ![Kanban board: task cards in columns with dates, tags and subtask progress](docs/screenshots/kanban.png) | ![Summary: this week's tasks grouped by list as an editable document, with templates, filters and display settings on the right](docs/screenshots/summary.png) |
| **Habits** | **Focus (dark theme)** |
| ![Habits: weekly check-ins, month calendar, streaks and a yearly heat map](docs/screenshots/habits.png) | ![Pomodoro focus: timer, totals and focus records, dark theme](docs/screenshots/focus-dark.png) |
| **Countdowns** | **Statistics** |
| ![Countdowns: ring, classic, soft, calendar and solid cards](docs/screenshots/countdown.png) | ![Statistics: completed tasks, completion rate, the completion trend and a year of completions](docs/screenshots/stats.png) |

The screenshots show the Chinese UI with demo tasks, habits, focus records and countdowns. The app follows your browser language, so English browsers get the English UI.

### Quick add and everyday actions

Type tags, dates, times, repeats and priorities straight into the quick-add box. A recognized date phrase is highlighted in blue, with how it was read shown beside the box (such as "Nov 21 15:00 · Weekly on Monday"); clicking it, or pressing Backspace at its edge, only cancels the recognition and keeps the text. Tasks added in Today, Tomorrow or Next 7 Days go to the Inbox with that date preset; a date typed in the input takes precedence.

| Input | Effect |
| --- | --- |
| `#tag` | Add a tag |
| `today` `tomorrow` `friday` `next friday` `this sunday` `in 3 days` `in 2 weeks` `dec 31` `31st december` `9/5` (an optional `~` prefix is allowed) | Set the date; a month and day that have already passed roll over to next year; "next friday" is the Friday of next week |
| `3pm` `tomorrow at 3pm` `3pm tomorrow` `10:30` `noon` `tonight 8pm` | Set a time, making it a timed task; a time alone is today, or tomorrow once it has passed |
| `every day` `every weekday` `every monday and thursday` `every other monday` `monthly` `every 3 days` (a time may follow, as in `every weekday at 9am`) | Set a repeat rule; the date is the first occurrence |
| Chinese UI | `明天下午3点` `周五` `3天后` `下个月5号` `9月5日` `每周一早上9点` `每月15号` `每个工作日` |
| `!3` `!high` `!高` | High priority (`!2` / `!medium` for medium, `!1` / `!low` for low, `!0` / `!none` for none) |

In the task list you can also:

- Postpone all overdue tasks in one click; hover over a task row to set its date quickly
- Duplicate, move or delete tasks from the row menu, and undo mistakes from the toast
- Edit the description (rich text, see [Task descriptions](#task-descriptions)), subtasks, tags and comments in the detail panel; task rows show badges for reminders, repeats and descriptions

### Task descriptions

The description is a rich-text editor. It is still stored as Markdown in `content`, so the CLI, the API and calendar feeds see the same text.

- Type Markdown to format: `# ` headings, `- ` lists, `1. ` numbers, `[] ` checklists, `> ` quotes, ```` ``` ```` code, `---` dividers, `**bold**`, `==highlight==`, `[text](url)`, also right after Chinese text
- Type `/` (or `、` at the start of a line with Chinese punctuation) for the quick-insert menu, filtered in English, Chinese or pinyin; select text for the formatting toolbar; Ctrl/⌘ + B, I, U and K work
- Each line is a line of the stored text and unchanged lines are saved exactly as they were, so plain text from the CLI or TickTick is never escaped or reflowed
- Saves about a second after you stop typing, on blur, when switching tasks or closing the panel, and never when nothing changed; with "Show details", task rows show the description's first line

### Migrating from TickTick

1. In TickTick, open **Settings → Account → Backup & Import** and generate a backup. You get a `.csv` file.
2. On NodeTick's **API tokens** page (`/app/tokens`), click **Import from TickTick** under **Backup & restore**, choose the file and pick the lists to import. The browser parses the file, then imports it list by list.

- Folders become list groups; Kanban lists keep their columns; TickTick's inbox goes into the Inbox.
- Subtasks keep their parents and checklist items become subtasks; tags, descriptions, priorities, repeat rules and start/due times (all-day and multi-day included) come along. Reminders on all-day tasks become a number of days ahead, at your all-day reminder time.
- Completed and won't-do tasks are skipped unless you tick the box. TickTick backups contain no habits, focus records, comments or attachments.
- Importing the same backup again only adds new tasks; tasks imported earlier are never overwritten or duplicated, even if you changed or deleted them in NodeTick.
- TickTick doesn't document the backup format, so the importer reads columns by name and tolerates missing ones; rows it can't read are reported and skipped.

## Architecture

```mermaid
flowchart LR
  subgraph clients [Clients]
    web["Web app (React SPA)"]
    cli["nodetick CLI"]
    other["Any HTTP client"]
    ical["Calendar apps"]
  end
  subgraph cloudflare [Cloudflare]
    worker["Worker (Hono)<br/>Open API v1 · session API<br/>OAuth · static assets<br/>per-minute Cron push"]
    db[("D1 (SQLite)")]
  end
  web -->|"session cookie"| worker
  cli -->|"OAuth PKCE / Bearer token"| worker
  other -->|"Bearer token"| worker
  ical -->|"ICS subscription link"| worker
  worker --> db
  worker -.->|"Web Push reminders"| web
```

The web app and the CLI call the same `/open/v1/*` endpoints; the web app authenticates with a session cookie, so there is no token to configure. The Worker also serves the web app's static assets (with SPA fallback); `/api/*`, `/oauth/*` and `/open/v1/*` are always handled by Worker code. The OAuth consent page used by `nodetick auth login` is rendered on the server.

| Directory | Contents |
| --- | --- |
| `worker/` | Cloudflare Worker: Open API v1, `/api/*` session endpoints, OAuth PKCE, scheduled push (Hono + D1) |
| `webapp/` | React SPA, served by the Worker as static assets (Vite + Tailwind + zustand) |
| `cli/` | `nodetick` CLI (commander; commands mirror ticktick-cli) |
| `tests/` | E2E suite: tests a real server through the CLI |

## Deployment

You need a Cloudflare account (the free plan is fine), Node.js 22+ and pnpm (`corepack enable pnpm` is recommended; it uses the pnpm version pinned in `package.json`). The D1 schema is created automatically on the first request, so there are no tables to create by hand.

### Deploy from the command line (about 2 minutes)

**1. Clone and install dependencies**

```bash
git clone https://github.com/Windyskr/nodetick.git
cd nodetick
pnpm install
```

**2. Log in to Cloudflare and deploy**

```bash
pnpm --filter worker exec wrangler login
pnpm run deploy     # builds the web app, then deploys the Worker and static assets
```

`pnpm --filter worker exec wrangler …` runs the project's own Wrangler inside `worker/`, so it picks up `worker/wrangler.toml` automatically. All Wrangler commands below are written this way.

On the first deploy, Wrangler creates a D1 database named `nodetick-db` (or uses the existing one if your account already has a database with that name). You don't need to fill in a `database_id`.

> [!TIP]
> A database's location is fixed when it is created and can't be changed later; an automatically created one goes to the region nearest the network you deploy from. Every query is a round trip to the database, so distance shows (from Tokyo, a database in western North America costs about 130 ms per query). If your users are mostly in Asia, create it yourself before the first deploy: `pnpm --filter worker exec wrangler d1 create nodetick-db --location apac` (Asia-Pacific lands in Hong Kong). See the [D1 docs](https://developers.cloudflare.com/d1/configuration/data-location/) for other locations.

**3. Set the session secret**

```bash
pnpm --filter worker exec wrangler secret put SESSION_SECRET
```

When prompted, paste a random string of at least 32 characters (`openssl rand -hex 32` generates one). Registration and login don't work until it is set. Secrets take effect as soon as they are written, with no redeploy needed.

**4. Open the app**

Set the Worker runtime secret `SESSION_SECRET` to at least 32 random characters, then visit `https://nodetick.<your-subdomain>.workers.dev`. Register immediately to claim the first account as administrator. Anyone with the URL can then sign up for one of ten regular accounts.

> [!NOTE]
> `*.workers.dev` is unreachable on some networks (mainland China, for example). If needed, add a custom domain to the Worker in the Cloudflare dashboard.

### Deploy from the Cloudflare dashboard

1. Fork this repository and import your fork under Workers & Pages with these build settings:
   - Worker name: `nodetick` (must match `name` in `wrangler.toml`)
   - Build command: `pnpm install`
   - Deploy command: `pnpm run deploy`
2. The first deploy creates the D1 database `nodetick-db` automatically. If that fails, create a database with the same name in the dashboard, then deploy again.
3. Once deployed, add the secret `SESSION_SECRET` (a random string of 32+ characters) in the Worker's settings.

### Enable browser notifications (optional)

**1. Generate a VAPID key pair**

```bash
pnpm --filter worker generate:vapid
```

**2. Set the public key and contact**

In the Worker's settings in the Cloudflare dashboard, add the variables `VAPID_PUBLIC_KEY` (the public key from the output) and `VAPID_SUBJECT` (such as `mailto:admin@example.com`). Alternatively, put them under `[vars]` in `worker/wrangler.toml` and run `pnpm run deploy` again:

```toml
[vars]
VAPID_PUBLIC_KEY = "<public key from the output>"
VAPID_SUBJECT = "mailto:admin@example.com"
```

**3. Store the private key only as a secret**

```bash
pnpm --filter worker exec wrangler secret put VAPID_PRIVATE_KEY
```

Never write the private key into a file or commit it to the repository. Once everything is configured, a Cron Trigger scans for due reminders every minute and pushes them to subscribed browsers via Web Push.

### Microsoft To Do import

Microsoft To Do has no export, so the import reads lists and tasks through Microsoft Graph, which needs a Microsoft Entra app registration. Sign-in uses the device code flow: the web app shows a code that the user enters on Microsoft's sign-in page. The flow needs no redirect URI, so one app registration can serve any number of NodeTick deployments.

By default NodeTick uses a shared app registered by the project maintainer (client ID `3d591cb1-29ed-41a5-8cda-9384dd283e11`), so the import works without any setup. Tokens only pass through your own deployment; the app owner never gets them and cannot see your data. The app has no verified publisher, so the consent page marks it as unverified; personal accounts can consent themselves, while work or school accounts from other organizations may need their admin's approval. The shared app may be disabled at any time (for example if it gets abused); the import then fails, and you can switch to your own app as described below. To turn the import off, set `MS_TODO_CLIENT_ID` to `off`.

**Use your own app (optional)**

1. Sign in to the [Azure portal](https://portal.azure.com) or the [Microsoft Entra admin center](https://entra.microsoft.com) and go to **App registrations** → **New registration**. Since June 2024, new apps must be registered in a directory (tenant). With only a personal account (outlook.com and the like) and no directory, the Entra admin center says the account does not exist in the tenant, and the Azure portal's App registrations page says that creating applications outside of a directory has been deprecated. In that case, first [sign up for a free Azure account](https://azure.microsoft.com/pricing/purchase-options/azure-account) with that account (phone and card verification; nothing is charged unless you upgrade to pay-as-you-go). It comes with a default directory; then register the app in the Azure portal. The directory and the app registration do not depend on the subscription and keep working after the free credit ends.
2. Pick any name (such as `NodeTick`); under **Supported account types** choose the option covering any Entra ID tenant plus personal Microsoft accounts (**Accounts in any organizational directory and personal Microsoft accounts** in the older UI); leave the redirect URI empty.
3. Under **Authentication**, set **Allow public client flows** to **Yes** and save. In the newer **Authentication (Preview)** page, it is a toggle on the **Settings** tab.
4. Under **API permissions** → **Add a permission** → **Microsoft Graph** → **Delegated permissions**, select `Tasks.Read`. Without a verified publisher, the same accounts can consent themselves as with the shared app.
5. Copy the **Application (client) ID** from the app's overview page and add it as the variable `MS_TODO_CLIENT_ID` in the Cloudflare dashboard, or put it under `[vars]` in `worker/wrangler.toml` and run `pnpm run deploy` again. A client ID is not a secret.

With either the shared app or your own, for personal accounts only, set `MS_TODO_TENANT` to `consumers` (the app's account types must include personal accounts); for work or school accounts only, set it to `organizations` or a tenant ID. Some organizations block device code sign-in.

**Import**

On the web app's **API tokens** page (`/app/tokens`), click **Import from Microsoft To Do** under **Backup & restore**, sign in, and pick the lists to import. What gets imported:

- Each list becomes a list; To Do's built-in **Tasks** list goes into the Inbox. The **Flagged email** list (flagged Outlook mail) is unchecked by default.
- Steps become subtasks; notes, categories (as tags), importance (as high priority), due dates and repeat rules come along. Completed tasks are left out unless you tick the box.
- Due dates become all-day tasks. A reminder on the due day, or on a task without a due date, makes the task a timed task at the reminder time that reminds on time; a reminder before the due day keeps the task all-day and becomes an offset from the **All-day reminder time**.
- Attachments and list groups are not imported (Graph does not expose list groups).
- The import only asks for read access and never changes Microsoft To Do. Importing again only adds new tasks: tasks imported before are never overwritten or duplicated, even if you have edited them in NodeTick or moved them to the trash.

### Configuration

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `SESSION_SECRET` | Secret | Yes | Random string of 32+ characters used to sign the session's CSRF tokens |
| `VAPID_PUBLIC_KEY` | Variable | No | Web Push public key |
| `VAPID_SUBJECT` | Variable | No | Contact for the push sender (`mailto:` or `https:`) |
| `VAPID_PRIVATE_KEY` | Secret | No | Web Push private key |
| `MS_TODO_CLIENT_ID` | Variable | No | Client ID of the Entra app for the Microsoft To Do import; unset uses the shared app, `off` turns the import off |
| `MS_TODO_TENANT` | Variable | No | Tenant for Microsoft sign-in: `common` (default), `consumers`, `organizations` or a tenant ID |

Variables added in the Worker's settings in the Cloudflare dashboard take effect immediately and are kept on later deploys (`wrangler.toml` enables `keep_vars`). Variables under `[vars]` in `worker/wrangler.toml` take effect on the next deploy and override dashboard variables of the same name. Set secrets with `pnpm --filter worker exec wrangler secret put <NAME>`.

## CLI

`@nodetick/cli` is not published to npm yet, so install it from source:

```bash
pnpm --filter cli build
pnpm add -g ./cli    # provides the nodetick command globally; or skip this and run node cli/dist/index.js
```

`pnpm add -g` needs pnpm's global bin directory on your `PATH`; run `pnpm setup` once before using it for the first time.

**Log in**

```bash
nodetick auth login --server https://nodetick.example.workers.dev   # OAuth in the browser
nodetick auth token <token> --server https://...                    # no browser: use a token created in the web app
nodetick auth status
```

Create tokens on the **API tokens** page of the web app (`/app/tokens`).

**Common commands**

```bash
nodetick project create --name Work
nodetick task create --title "Buy milk" --project <projectId> --tags groceries
nodetick task search milk --status 0
nodetick habit checkin <habitId> --stamp 20260831 --value 5
nodetick focus list --from "2026-08-01T00:00:00+0000" --to "2026-08-30T23:59:59+0000" --type pomodoro
nodetick countdown create --name "Launch day" --date 2026-12-31
nodetick countdown create --name "Mom's birthday" --date 1965-09-10 --kind birthday --repeat yearly --lunar --reminders same-day,1-week --reminder-time 08:00
nodetick countdown update <countdownId> --date 2027-01-01
nodetick countdown delete <countdownId>

nodetick backup export                    # export everything to nodetick-backup-<today>.json
nodetick backup export ./my-backup.json   # choose the output path
nodetick backup import ./my-backup.json   # merge by id without deleting existing data
```

- Most commands accept `--json` to print the raw API JSON.
- The server URL and token are saved in `~/.config/nodetick/config.json` (mode 600); the `NODETICK_SERVER` / `NODETICK_TOKEN` environment variables take precedence, which suits CI.
- See `nodetick --help` and `nodetick <command> --help` for all options.

### Compatibility with ticktick-cli

`nodetick` mirrors the official ticktick-cli commands, and the server implements the Open API v1 endpoints behind the following commands:

- **Tasks**: get / create / update / complete / delete / move / completed / filter / search; add, delete and list comments; subtasks, parent and child tasks, tags, reminders, repeat rules, focus summaries
- **Projects (lists)**: create, read, update and delete; `data` (project + tasks + Kanban columns); groups (folders); Kanban columns
- **Tags**: list / create (tags used on tasks are registered automatically)
- **Habits**: get / list / create / update / checkin (upsert by date) / checkins range queries / section list
- **Focus**: get / list (time range of at most 30 days) / create / update / delete; both Pomodoro and stopwatch records
- **Countdowns**: list / create / update / delete (the official API only has list; writes are a NodeTick extension)

Authentication works the same way as the official CLI: OAuth PKCE (`nodetick auth login`) and manual tokens (`nodetick auth token`).

These official commands are not implemented yet (compared with ticktick-cli 0.1.16): preference get; task complete-batch, assign, unassign; project members; tag update, rename, delete; calendar account list, calendar event query.

## API

The base path is `{server}/open/v1`, and the endpoints follow the [TickTick Open API v1](https://developer.ticktick.com/api#/openapi). Authenticate with `Authorization: Bearer <ntk_…>` or the web app's session cookie. Endpoints marked ★ are NodeTick extensions.

<details>
<summary><b>Tasks</b></summary>

| Method | Path | Description |
| --- | --- | --- |
| GET | `/project/{projectId}/task/{taskId}` | Get a task |
| POST | `/task` | Create a task |
| POST | `/task/{taskId}` | Update a task (can also toggle `status` 0 ↔ 2) |
| POST | `/project/{projectId}/task/{taskId}/complete` | Complete a task |
| DELETE | `/project/{projectId}/task/{taskId}` | Delete a task (soft delete; it goes to the trash) |
| POST | `/task/move` | Move tasks between projects |
| POST | `/task/completed` | Query completed tasks |
| POST | `/task/filter` | Filter tasks by criteria |
| POST | `/task/search` | Full-text search: every word must appear in the title, description, a subtask or a tag; `#name` matches tags only |
| GET | `/project/{projectId}/task/{taskId}/comments` | List comments |
| POST | `/project/{projectId}/task/{taskId}/comment` | Add a comment |
| DELETE | `/project/{projectId}/task/{taskId}/comment/{commentId}` | Delete a comment |
| GET | `/task/trash` | List the trash ★ |
| POST | `/task/trash/{taskId}/restore` | Restore from the trash ★ |
| DELETE | `/task/trash/{taskId}` | Delete permanently ★ |

</details>

<details>
<summary><b>Projects, groups and Kanban columns</b></summary>

| Method | Path | Description |
| --- | --- | --- |
| GET | `/project` | List projects (the first call creates the Inbox, whose `id` is `inbox`) |
| POST | `/project` | Create a project |
| GET | `/project/{projectId}` | Get a project |
| POST | `/project/{projectId}` | Update a project |
| DELETE | `/project/{projectId}` | Delete a project |
| GET | `/project/{projectId}/data` | Project + tasks + Kanban columns |
| GET / POST | `/project/group` | List groups / create a group |
| POST / DELETE | `/project/group/{groupId}` | Update / delete a group |
| GET / POST | `/project/{projectId}/column` | List columns / create a column |
| POST | `/project/{projectId}/column/{columnId}` | Update a column |
| DELETE | `/project/{projectId}/column/{columnId}` | Delete a column ★ |

</details>

<details>
<summary><b>Tags, habits, focus, countdowns, filters, summary</b></summary>

| Method | Path | Description |
| --- | --- | --- |
| GET / POST | `/tag` | List tags / create a tag |
| POST / DELETE | `/tag/{tagName}` | Update (rename, color, order, parent tag `parentId`) / delete a tag (its sub-tags become top-level) ★ |
| GET / POST | `/habit` | List habits / create a habit |
| GET / POST | `/habit/{habitId}` | Get / update a habit |
| POST | `/habit/{habitId}/checkin` | Check in (upsert by date; clears that day's itemized entries) |
| GET | `/habit/checkins` | Query check-ins by date range |
| GET | `/habit/sections` | Habit sections (Morning / Afternoon / Night; Others is id `-1`) |
| DELETE | `/habit/{habitId}` | Delete a habit with its check-ins, entries and logs ★ |
| POST | `/habit/{habitId}/checkin/entry` | Add one check-in `{stamp, value, time?, goal?}`; the day's total grows atomically ★ |
| POST / DELETE | `/habit/{habitId}/checkin/entry/{entryId}` | Edit `{value?, time?}` / remove one check-in ★ |
| GET | `/habit/{habitId}/checkin/entries` | Itemized check-ins (up to 366 days) ★ |
| DELETE | `/habit/{habitId}/record/{stamp}` | Delete one day's log ★ |
| GET / POST | `/habit/{habitId}/records`, `/habit/{habitId}/record` | Query / write habit records ★ |
| GET | `/focus` | List focus records (time range of at most 30 days) |
| POST | `/focus` | Create a focus record |
| GET / DELETE | `/focus/{focusId}?type=` | Get / delete a focus record |
| POST | `/focus/{focusId}` | Update a focus record (only the fields sent) |
| GET | `/focus/stats?tz=&from=&to=&taskId=` | Focus stats: all-time totals; with `from` / `to` (local days, at most 371) also the period's days, tasks, lists and hours of day in `tz`; `taskId` narrows it to one task ★ |
| GET | `/focus/history?before=&limit=` | Every focus record (Pomodoro and stopwatch), newest first, up to 100 per page; pass the previous page's `nextBefore` as `before` ★ |
| GET | `/countdown` | List countdowns (plus NodeTick fields such as `note`, `pinned`, `archived`, `reminderTime`, `lunar`, `numberFormat`, `showInCalendar`) |
| POST | `/countdown` | Create a countdown ★ |
| POST / DELETE | `/countdown/{countdownId}` | Update (only the fields sent) / delete a countdown ★ |
| GET / POST | `/filter` | List filters / create a filter (lists, tags, date, priority and status, plus `keywords` and `kinds`) ★ |
| POST / DELETE | `/filter/{filterId}` | Update / delete a filter ★ |
| GET / POST | `/summary/state` | The Summary page's settings (`config`) and the edited draft (`draft`, `draftKey`); POST changes only the fields sent, `draft: null` drops the draft ★ |
| GET / POST | `/summary/template` | List summary templates / create one `{name, config}` (up to 100 per user) ★ |
| POST / DELETE | `/summary/template/{templateId}` | Update (`name`, `config`, `sortOrder`) / delete a summary template ★ |

</details>

<details>
<summary><b>Backup and calendar subscription ★</b></summary>

| Method | Path | Description |
| --- | --- | --- |
| GET | `/backup/export` | Export a full backup (JSON) |
| POST | `/backup/import` | Import a backup, merging by id (other users' data is skipped) |
| GET | `/feed.ics?token=<secret>` | Calendar subscription (ICS); authenticated by the secret in the subscription link, no Bearer token needed |

</details>

<details>
<summary><b>Browser notifications ★</b></summary>

| Method | Path | Description |
| --- | --- | --- |
| GET | `/notification/config` | Push public key and current notification settings |
| PUT | `/notification/settings` | Update notification settings (optionally the daily digest: `digestEnabled`, `digestTime`) |
| POST / DELETE | `/notification/subscribe` | Subscribe / unsubscribe this browser (optional `lang`: `zh` / `en`; pushes use that device's language) |
| POST | `/notification/test` | Send a test notification |

</details>

<details>
<summary><b>Sessions and OAuth (not under <code>/open/v1</code>)</b></summary>

Session endpoints used by the web app, authenticated by cookie:

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/register/status` | Returns availability and remaining spots. Returns 503 if the session secret is missing or too short |
| POST | `/api/register` | The first user becomes the administrator. Later signups are regular users. Public registration stops at 11 accounts |
| POST | `/api/login` | Log in |
| POST | `/api/logout` | Log out |
| GET | `/api/me` | Current user |
| POST | `/api/password` | Change password |
| GET / POST | `/api/tokens` | List tokens / create a token |
| POST | `/api/tokens/{tokenId}/revoke` | Revoke a token |
| GET / POST | `/api/admin/users` | List users / add a user (admin only) |
| DELETE | `/api/admin/users/{id}` | Delete a user and all their data (admin only) |
| POST | `/api/admin/users/{id}/password` | Reset a user's password (admin only) |
| GET / POST | `/api/export`, `/api/import` | Download a backup / import a backup |
| GET | `/api/export/calendar.ics` | Download an ICS calendar file |
| GET / POST | `/api/feed`, `/api/feed/regenerate` | Show / regenerate the calendar subscription link (the old link stops working immediately) |
| GET | `/api/import/microsoft/config` | Whether the Microsoft To Do import is turned on |
| POST | `/api/import/microsoft/device`, `/api/import/microsoft/token` | Start a device code sign-in / poll for its result (relayed to Microsoft) |
| POST | `/api/import/microsoft/tasks` | Import a batch of one list's tasks (Graph format, up to 200 per request; already imported tasks are skipped) |
| POST | `/api/import/ticktick/tasks` | Import a batch of one list's tasks from a TickTick backup (the browser parses the CSV; up to 200 per request; already imported tasks are skipped) |

OAuth (client id `nodetick-cli`):

| Method | Path | Description |
| --- | --- | --- |
| GET / POST | `/oauth/authorize` | Consent page (PKCE S256, loopback redirect URIs only) |
| POST | `/oauth/token` | Exchange an authorization code for a token |

</details>

**Field conventions** follow the official CLI: `status` (0 open / 2 completed / -1 abandoned; completing or abandoning records `completedTime`), `priority` (0 none / 1 low / 3 medium / 5 high), `etag` for optimistic locking, reminder `TRIGGER` strings, and `RRULE` / `ERULE` repeat rules. Reminders and repeat rules are stored and returned as is. Completing a repeating task spawns the next occurrence from its rule, which may use `FREQ` (daily / weekly / monthly / yearly), `INTERVAL`, `BYDAY` (including `2TU` for the second Tuesday and `-1FR` for the last Friday), `BYMONTHDAY` (`-1` is the last day), `BYMONTH`, `BYSETPOS`, `UNTIL` and `COUNT`; `COUNT` is the number of occurrences left including the current one and drops by one with each spawned occurrence. Countdown `reminders` are `same-day`, `1-day`, `2-days`, `3-days`, `1-week` and `1-month`; `reminderTime` is `HH:MM` or `null` (the all-day reminder time); `repeatFlag` is `yearly`, `monthly` or `null`; with `lunar: true`, `date` is the Gregorian day of the lunar date (1900-01-31 to 2100-12-31) and `yearly` repeats on the lunar calendar. Dates must be real calendar dates in `yyyy-MM-dd` format, optionally with a time and time zone (such as `2026-04-07T09:00:00+0800`); a field of the wrong type (an object as the title, for example) gets a 400.

## Security model

- **API tokens** (`ntk_…`, 256 random bits) are stored only as SHA-256 hashes. The plaintext is shown once, and tokens can be revoked at any time in the web app.
- **Passwords** use PBKDF2-SHA-256 with 100,000 iterations (the maximum the Cloudflare runtime allows) and a separate 16-byte random salt per password. Each hash records its iteration count, so changing the parameters later doesn't affect existing users.
- **Accounts** count toward the 11-account public signup limit, including the first administrator and manually created accounts. Deleting an account reopens registration if the total falls below 11. Administrators can still add accounts manually.
- **Calendar subscription links** carry a 128-bit random secret and can only read dated tasks. Regenerate the link at any time and the old one stops working immediately.
- **The Microsoft To Do import** only asks for the read-only `Tasks.Read` permission. Sign-in uses the maintainer's shared app by default, but tokens never reach the maintainer. The Worker only relays the device code sign-in; Microsoft's access token lives in browser memory and is never stored in the database. For this, the web app's CSP additionally allows only `https://graph.microsoft.com`.
- **Session cookies** are HttpOnly, Secure and SameSite=Lax; write requests to `/api/*` must also be same-origin (Origin / Referer is checked). The OAuth consent form uses a signed CSRF token.
- **Brute-force protection**: 10 failed logins in a row from the same IP or for the same account lock it for 2 minutes, and failed attempts get a fixed response delay to blunt timing probes; each IP can try to register at most 5 times per 15 minutes. Logins, registrations and lockouts are written to an audit log.
- **Security headers**: every response carries CSP, `X-Frame-Options: DENY` and other security headers; request bodies are capped at 1 MB.
- **Trust model**: single-user trust. Anyone holding a token can read and write **your** data, so keep your tokens safe.

## Local development

Put a local secret in `worker/.dev.vars` first (git ignores this file); otherwise you can't register or log in:

```ini
SESSION_SECRET=<random string of 32+ characters>
```

To debug push notifications, also add `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` and `VAPID_SUBJECT`.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the Worker (`wrangler dev` on port 8787, creates a local D1 automatically) |
| `pnpm --filter webapp dev` | Start Vite (port 5173), proxying `/api`, `/open/v1` and `/oauth` to 8787 |
| `pnpm test` | Run all worker and webapp tests |
| `pnpm --filter worker test` | Worker integration tests (vitest + @cloudflare/vitest-pool-workers, real D1 semantics) |
| `pnpm --filter webapp test` | Web app unit tests for pure logic (quick-add parsing, dates, i18n) |
| `pnpm test:e2e` | Test a real server with the `nodetick` CLI; see [tests/README.md](tests/README.md) |
| `pnpm test:web` | Build the web app and test loading, errors, empty states, narrow screens, the summary flow, and stray strings from the other language on every page, dialog and menu, in Chrome against an empty local database (Playwright) |
| `pnpm build` | Compile the CLI and build the web app into `webapp/dist` |
| `pnpm type-check` | Run `tsc` on every workspace |

`pnpm run deploy` builds the web app first, then deploys the Worker and static assets.

## Roadmap

- [x] Focus: add a stopwatch mode, fuller cumulative stats and a complete record history.
- [x] Countdowns: round out reminders, repeats, notes, styles, archiving and display settings to match TickTick's own Countdown feature more closely.
- [x] Search: filter by list, tag, date, priority, type and status, and save a search as a filter.
- [x] Summary: persist summaries and wire up templates, saving, copying and sharing.
- [x] Habits: custom repeat rules, editing, multiple numeric check-ins and historical stats.
- [x] Upgrade task descriptions to a rich-text editor with `/` quick insert, closer to TickTick's editor.
- [x] Localize the remaining hard-coded English strings, and add E2E tests for loading, error, empty and responsive states in production.
- [x] Treat the first natural-language date in quick add as a special element: the text stays in the input with a blue recognized state, and clicking it or pressing Backspace at its edge only cancels the recognition without deleting the text.
- [x] Calendar Year / Month / Week / Day / Schedule / 3-day / 2-week views and time-range scheduling.
- [x] Admin user management (invite codes were dropped; admins add users directly).
- [x] Fix how focus record times are serialized and displayed, keeping the local time zone instead of labeling local times as UTC.

## Disclaimer

NodeTick implements the *documented* behavior of the TickTick Open API used by the official CLI. It is not affiliated with TickTick (Appest Inc.) in any way; please don't report NodeTick issues to TickTick.

Remember to back up your data regularly:

```bash
pnpm --filter worker exec wrangler d1 export nodetick-db --remote --output ../nodetick-backup.sql   # runs in worker/, so the backup lands in the repo root
```

You can also export with commands such as `nodetick task filter --json`.

## License

[MIT](LICENSE)

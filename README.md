# Lab 11 - React: effects, fetching & async state

The last React lab, building on your Lab 09 to-do app:

| Lab | You add | Topic |
|-----|---------|-------|
| 09 | a `useTodos` hook + routing | custom hooks, React Router |
| 11 | loading from a server | `useEffect`, fetching, loading/error, `AbortController` |

Until now the todos were a hard-coded array. This week they load from a mock endpoint (`public/todos.json`) when the app mounts - and your `useTodos` hook owns the whole async lifecycle: a loading state, an error state, and cancelling a stale request.

## Getting your copy of the starter repo

The starter for this lab is a **template repository** on GitHub (the link is on Canvas). Make your own copy of it - work in *your* copy, never in the template:

1. Open the template repo and click **Use this template → Create a new repository**.
2. Name it `csci3230u-lab-11-<your-github-username>`, set the visibility to **Private**, and create it.
3. Add your **lab instructor (TA)** and the **course instructor** as collaborators (**Settings → Collaborators and teams → Add people**) - your work cannot be marked if they cannot see it.
4. Clone your new copy and work there:

   ```bash
   git clone <your-repo-url>
   cd <your-repo-dir>
   ```

## Continue from your Lab 09 solution

Copy these four components in (unchanged): `src/TodoList.jsx`, `src/TodoItem.jsx`, `src/AddTodoForm.jsx`, `src/TodoView.jsx`.

The starter provides:

| File | State |
|------|-------|
| `public/todos.json` | a mock endpoint - Vite serves it at `/todos.json` (dev *and* build) |
| `src/App.jsx` | it now branches on `status`: shows *Loading…*, an error message, or the routed list |
| `src/useTodos.js` | you write the loading; add the `useEffect` fetch |
| `src/main.jsx`, `src/App.test.jsx`, `package.json` | scaffold, tests, deps |

```bash
npm install
npm run dev
npm test
```

## Requirements - finish `src/useTodos.js`

The hook already holds `todos` (now starting empty) and a `status` (`"loading"`). Add a `useEffect` that loads the data once, on mount:

```js
useEffect(() => {
  const controller = new AbortController();
  fetch("/todos.json", { signal: controller.signal })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => { setTodos(data); setStatus("ok"); })
    .catch((err) => { if (err.name !== "AbortError") setStatus("error"); });
  return () => controller.abort();
}, []);
```

The three concerns every data fetch has:

1. **Which request, and when** - fetch on mount, so the dependency array is `[]`.
2. **What state it's in** - `"loading"` → `"ok"` (got data) or `"error"` (a bad response, or the network failed). `fetch` only rejects on a *network* failure, so check `res.ok` yourself.
3. **Cancel the stale one** - the cleanup `() => controller.abort()` cancels a request that's still in flight if the component unmounts (or the effect re-runs), so an old response can't overwrite newer state. Ignore the resulting `AbortError`.

`App` already shows the right thing for each `status` - once the load works, the rest of the app (add / toggle / delete / filter) lights up.

## Try the states for real

- **Loading:** in DevTools → Network, throttle to Slow 3G and reload - you'll see Loading….
- **Error:** rename `public/todos.json` (or go offline) and reload - you'll see the error message (the `res.ok` check fires).

## The AI rules

- **You may use an AI agent to generate the code** above, but you must use free models only (for fairness)
- **Document every use** in `AI-USAGE.md` - the verbatim prompt, the files, and what you kept / changed / rejected. Add it before you commit that code, with a `// AI-assisted - see AI-USAGE.md #N` marker where it lives
- **Reflect:** what did the agent get wrong or do awkwardly? (in `AI-USAGE.md`)
- **Own every line.** You may be asked to explain any line the agent wrote. If you can't explain it, don't submit it

## Quality bar (this is graded)

- **All 7 tests pass** (`npm test`) - including the loading and error tests
- The hook reaches `"error"` on a failed response (you checked `res.ok`), not just a network outage
- The effect cancels its request on cleanup (`AbortController` + the returned function), and ignores `AbortError`

## How you're graded

- **Automated:** `npm test` - 7 tests (the suite mocks `fetch` and waits for the load)
- **By rubric:** loading/error handled in the hook; the `AbortController` cleanup is present

## Stretch (optional)

Migrate the app to TypeScript - rename files to `.tsx`/`.ts`, add a `Todo` type (`{ id: number; text: string; done: boolean }`), and type the hook's return.

## How to submit

Commit and **push to `origin`** (`.gitignore` keeps `node_modules/` out). The graded state is whatever is on `main`.

However, since lab marks do sometimes go missing, I would encourage everyone to submit the URL of their repository to Canvas as the submission for this lab assignment (and for all other labs).  If there are any lab mark discrepancies, at least we have your submission to re-mark it.


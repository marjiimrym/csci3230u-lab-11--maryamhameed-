# AI-USAGE.md — Lab 11



**Free models only.** Drop a marker where AI-assisted code lives: Claude

---

## Log (one entry per AI use — copy the block for each)

### #1 — <short title>
- **Date:** 2026-12-7
- **Tool / model:** <Gemini>
- **Files:** `useTodos.js`
- **Prompt (verbatim):**

  ```
  <Explain the existing code and what the expected output looks like>
  <How should I go on about making the the add-input a controlled component?>
  <How can I implement the clear all filter using a seperate function>
  ```

- **What it produced & what I kept / changed / rejected:** <1–3 sentences — and why the
  result is correct>
  I honestly just copied the code from Clayton. But I used AI to breakdown the code and what each part does. 

---

## Reflection (required)

- **What did the agent get wrong, or do awkwardly?** (2–3 sentences. e.g. it mutated)
  
  1. Why does useEffect take an empty array [] as its second argument?
  AI ANSWER (copy paseted): The second argument to useEffect is the dependency array—it tells React when to re-run the effect.With [] (empty array): React sees there are no values to watch for changes, so it runs the effect only once, right after the component first mounts (renders on screen for the first time). That's what you want for fetching initial data like /todos.json.
  Without a dependency array at all: React runs the effect after every single render. Since setTodos(data) and setStatus("ok") trigger a re-render, leaving [] out would cause an infinite loop of fetching and re-rendering.

  2. Why should I be manually checking if (!res.ok) throw new Error(...) instead of just relying on .catch(...)?
  AI ANSWER (copy pasted): Because fetch() only rejects its Promise on a network failure (for example, no internet connection or the server is unreachable). If the server responds with an HTTP error status like 404 Not Found or 500 Internal Server Error, fetch() still considers that a successful HTTP response and resolves normally—so .catch(...) would not run on its own.

- **Explain-every-line check:** I can explain every line of the AI-assisted code in this
  lab and why it's correct. ☐  *(Your TA may ask you to walk through any of it.)*
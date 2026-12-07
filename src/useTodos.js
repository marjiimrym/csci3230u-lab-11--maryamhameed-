import { useState, useEffect } from "react";

// The hook now LOADS the todos from a mock endpoint (public/todos.json) instead
// of a hard-coded array, and owns the async lifecycle: loading -> ok / error.
// The add/toggle/delete actions below are unchanged from Lab 09 — your job is
// the load.
export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "ok" | "error"

  // TODO: load the todos once, on mount.
  //   - a useEffect with an empty dependency array  ([])
  //   - fetch("/todos.json"); check res.ok (a 404 still "resolves"!), then res.json()
  //   - on success:  setTodos(data); setStatus("ok")
  //   - on a bad response / network error:  setStatus("error")
  //   - cancel a stale request: make an AbortController, pass { signal } to fetch,
  //     return () => controller.abort() from the effect, and ignore the AbortError
  //     in your catch (if (err.name !== "AbortError") …)

  //start with an empty array to display loading state
  //started with an empty dependency array so fetch runs once and the component mounts
  useEffect(() => {
    const controller = new AbortController();

    fetch("/todos.json", {signal: controller.signal}) //links feth request to controller
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setTodos(data);
        setStatus("ok");
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setStatus("error");
        }
      });

    return () => controller.abort(); //cancels the request if the component unmounts before it finishes,
  }, []);

  function addTodo(text) {
    const id = Math.max(0, ...todos.map((t) => t.id)) + 1;
    setTodos([...todos, { id, text, done: false }]);
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  return { todos, status, addTodo, toggleTodo, deleteTodo };
}

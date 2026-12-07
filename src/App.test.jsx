// Tests for the async to-do app. Run with: npm test
// The todos are fetched, so we mock `fetch` and wait for the load with findBy*.
import { test, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";

const TODOS = [
  { id: 1, text: "Read the lab README", done: true },
  { id: 2, text: "Build the to-do list", done: false },
  { id: 3, text: "Add one of your own", done: false },
];

function mockFetch(response) {
  vi.stubGlobal("fetch", vi.fn(() => Promise.resolve(response)));
}

function renderApp(route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  // default: the endpoint returns the todos successfully
  mockFetch({ ok: true, json: () => Promise.resolve(TODOS) });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("shows a loading state, then the todos", async () => {
  renderApp();
  expect(screen.getByText(/loading/i)).toBeTruthy();
  expect(await screen.findByText("Build the to-do list")).toBeTruthy();
});

test("shows an error state when the fetch fails", async () => {
  mockFetch({ ok: false, status: 500 });
  renderApp();
  expect(await screen.findByText(/couldn't load/i)).toBeTruthy();
});

test("shows a derived done count once loaded", async () => {
  renderApp();
  expect(await screen.findByText(/1 of 3 done/i)).toBeTruthy();
});

test("adds a todo", async () => {
  renderApp();
  await screen.findByText("Build the to-do list");
  await userEvent.type(screen.getByPlaceholderText(/add a todo/i), "Walk the dog");
  await userEvent.click(screen.getByRole("button", { name: /^add$/i }));
  expect(screen.getByText("Walk the dog")).toBeTruthy();
});

test("toggles a todo", async () => {
  renderApp();
  await screen.findByText("Build the to-do list");
  const checkboxes = screen.getAllByRole("checkbox");
  expect(checkboxes[1].checked).toBe(false);
  await userEvent.click(checkboxes[1]);
  expect(checkboxes[1].checked).toBe(true);
});

test("deletes a todo", async () => {
  renderApp();
  const item = (await screen.findByText("Build the to-do list")).closest("li");
  await userEvent.click(within(item).getByRole("button", { name: /delete/i }));
  expect(screen.queryByText("Build the to-do list")).toBeNull();
});

test("filters via the URL", async () => {
  renderApp("/completed");
  expect(await screen.findByText("Read the lab README")).toBeTruthy();
  expect(screen.queryByText("Build the to-do list")).toBeNull();
});

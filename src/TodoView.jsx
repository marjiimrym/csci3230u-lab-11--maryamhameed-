//reads dynamic parts of the url
import { useParams } from "react-router-dom";

//added after asking AI
//import the existing component which will render the todos
import TodoList from "./TodoList.jsx";

// This component is rendered by the route "/:filter" (see App.jsx). Read the
// filter straight from the URL and show only the matching todos.
//
// TODO:
//   const { filter } = useParams()   // "all" | "active" | "completed"
//   build `visible` from `todos`: active = not done, completed = done, all = everything
//   render <TodoList todos={visible} ... />


//displays full list with the toggle and delete handlers
//
export default function TodoView({ todos, onToggle, onDelete }) {
  const { filter } = useParams();

  //this is the default so it will show everything
  let visible = todos;
  //todos aren't done if active
  if (filter === "active") visible = todos.filter((t) => !t.done);
  else if (filter === "completed") visible = todos.filter((t) => t.done);

  //renders the filterlist; handlers are unchanged
  return <TodoList todos={visible} onToggle={onToggle} onDelete={onDelete} />;
}

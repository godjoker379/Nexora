import { useState } from "react";
import "./App.css";
import type { Todo } from "./db/database.ts";

function App() {
 

  const [todos, setTodos] = useState<Todo[]>([]); 
  const [text, setText] = useState("");

  return (
    <>
      <h1>hello</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            updateButton(todos, setTodos, text, setText);
          }
        }}
      ></input>
      <h1>
        <ol>
          {todos.map((todo) => (
            <li key={todo.id}>{todo.value}</li>
          ))}
        </ol>
      </h1>
    </>
  );
}



function updateButton(todos: any, todoSetFunc: Function, text: string, setTextFunc: Function) {
  todoSetFunc([...todos, {id: todos.length+1, value: text}]);
  setTextFunc("");
  console.log(todos);
}

export default App;
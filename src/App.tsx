import { useState } from "react";
import "./App.css";

function App() {
  const [list, setCount] = useState(["initial todo"]);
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
            updateButton(list, setCount, text, setText);
          }
        }}
      ></input>
      <h1>
        <ol>
          {list.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ol>
      </h1>
    </>
  );
}

function updateButton(list, countSetFunc: Function, text: string, setTextFunc: Function) {
  countSetFunc([...list, text]);
  setTextFunc("");
}

export default App;

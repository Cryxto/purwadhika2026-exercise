// import type React from "react";
import { TodoListInput } from "./components/TodoListInput";
import type { TodoItem } from "./contracts/todo";

// https://www.figma.com/design/CxBIpLb2atLLuILkIrtrwb/todo-app?node-id=0-1&p=f

// Insight 
//https://play.tailwindcss.com/T5zcKz4Abu
//https://play.tailwindcss.com/XjiqLt4dSm

const DummyTodos: TodoItem[] = [
  { id: "1", status: "active", text: "Cooking" },
  { id: "2", status: "active", text: "Walking" },
];

export function App() {

  const onFormSubmit = (e: FormData) => {
    // e.
  };

  return (
    <>
      <main>

        <h1>Todo</h1>
{/* 
        <section id="todo-form">
          <form action={onFormSubmit}>
            <input type="text" name="todo-add" id="todo-add" />
          </form>
        </section>

        <section id="todo-list">
          <TodoListInput todos={DummyTodos} />
        </section> */}

      </main>
    </>
  );
}

import React from "react";
import "./App.css";
import TodoList from "./components/TodoList";
import Counters from "./components/Counters";
import Store from "./components/Store";

function App() {
  return (
    <div className="container">
      <h1>🌐 React + LocalStorage Demo</h1>

      <section>
        <TodoList />
      </section>

      <section>
        <Counters />
      </section>

      <section>
        <Store />
      </section>
    </div>
  );
}

export default App;

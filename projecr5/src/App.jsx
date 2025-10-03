import React from "react";
import TodoList from "./components/TodoList";
import Counters from "./components/Counters";
import Store from "./components/Store";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>🌐 React + LocalStorage Demo</h1>
      <TodoList />
      <Counters />
      <Store />
    </div>
  );
}

export default App;

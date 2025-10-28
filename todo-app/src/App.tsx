import React from 'react';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1>To-Do List</h1>
      </header>
      <main>
        {/* AddTodo Component for adding tasks */}
        <AddTodo />
        {/* TodoList Component to display all tasks */}
        <TodoList />
      </main>
    </div>
  );
};

export default App;

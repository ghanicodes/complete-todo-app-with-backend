
import React, { useState, useEffect } from "react";

export default function TodoList() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch todos from backend
  const getTodos = async () => {
    const res = await fetch("http://localhost:3000/getdata");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    getTodos();
  }, []);

  // Add OR Update todo
  const addTodo = async () => {
    if (!text.trim()) return alert("Enter Todo...");

    if (editId) {
      await fetch(`http://localhost:3000/updatetodo/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: text }),
      });
      setEditId(null);
    } else {
      await fetch("http://localhost:3000/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: text }),
      });
    }

    setText("");
    getTodos();
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    await fetch(`http://localhost:3000/deletetodo/${id}`,
       { method: "DELETE" });
    console.log(id);
    
    getTodos();
  };

  const editTodo = (id, task) => {
    setEditId(id);
    setText(task);
  };


  return (
  <div className="max-w-lg mx-auto mt-12 p-6 rounded-3xl bg-white/40 backdrop-blur-xl shadow-2xl border border-white/20">

    <h1 className="text-3xl font-bold text-center mb-6 tracking-wide bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      ✨ Modern Todo List
    </h1>

    {/* Input */}
    <div className="flex gap-3 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a task..."
        className="flex-1 p-3 rounded-xl border border-gray-300 shadow-sm bg-white/60 backdrop-blur focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <button
        onClick={addTodo}
        className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 shadow-lg transform active:scale-95 transition"
      >
        {editId ? "Update" : "Add"}
      </button>
    </div>

    {/* List */}
    <ul className="space-y-3">
      {todos.length === 0 && (
        <p className="text-gray-500 text-center py-6">No tasks yet...</p>
      )}

      {todos.map((item) => (
        <li
          key={item._id}
          className="flex justify-between items-center bg-white/80 border border-gray-200 px-4 py-3 rounded-2xl shadow-md hover:shadow-lg transition"
        >
          <span className="font-medium text-gray-800">{item.task}</span>

          <div className="flex gap-2">
            <button
              onClick={() => editTodo(item._id, item.task)}
              className="p-2 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-white shadow-sm transition"
            >
              Edit
            </button>

            <button
              onClick={() => deleteTodo(item._id)}
              className="p-2 rounded-xl bg-red-600 hover:bg-red-700 text-white shadow-sm transition"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  </div>
  );
}
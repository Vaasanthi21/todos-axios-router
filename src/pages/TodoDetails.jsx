import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTodoById } from "../api/todoService";

const TodoDetails = () => {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const data = await getTodoById(id);
        setTodo(data);
      } catch (err) {
        setError("Failed to load todo details");
        console.error(err);
      }
    };
    fetchTodo();
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!todo) return <p>Loading...</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Todo Details</h1>
      <p><strong>ID:</strong> {todo.id}</p>
      <p><strong>Title:</strong> {todo.title}</p>
      <p><strong>Status:</strong> {todo.completed ? "✅ Completed" : "❌ Pending"}</p>
      <p><Link to="/">← Back to list</Link></p>
    </div>
  );
};

export default TodoDetails;

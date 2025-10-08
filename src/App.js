import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, editTodo, deleteTodo } from "./slice/todoSlice";

function App() {
  const [task, setTask] =useState('');
  const [edit, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (task.trim()) {
      dispatch(addTodo(task));
      setTask('');
    }
  };

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const handleSaveEdit = (id) => {
    if (editText.trim()) {
      dispatch(editTodo({ id, newText: editText }));
      setEditId(null);
      setEditText('');
    }
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
  };

  return (
    <div style={{ width: "320px", margin:"40px auto", fontFamily: "sans-serif" }}>
       <h1 style={{ textAlign: "center"}}>📝 Redux Todo App</h1>

<div style={{ marginBottom: "10px", textAlign: "center" }}>
  <input
    type="text"
    placeholder="Enter Task..."
    value={task}
    onChange={(e) => setTask(e.target.value)}
    style={{ padding: "4px", width: "70%" }}
  />
     <button onClick={handleAdd} style={{ 
       marginLeft: "5px",
       padding: "4px 8px", 
       backgroundColor:"green",
       color:"white",
       border: "none",
       borderRadius: "4px",
      }}>Add</button>
</div>

   <ul style={{ listStyle: "none", padding: 0 }}>
    {todos.length === 0 ? (
      <p style={{ textAlign: "center", color: "#555"}}>No tasks yet.</p>
    ):(

    todos.map((t) => (
      <li key ={t.id}
      style={{ 
        border: "1px solid #ccc",
        padding: "5px",
        marginBottom: "5px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        {edit === t.id ? (

          <>
          <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          style={{padding: "3px", width: "60%" }}
          />
          <button onClick={() => handleSaveEdit(t.id)}
            style={{ 
              padding: "3px 6px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
            >Save</button>
          </>
        ) : (
          <>
          <span>{t.text}</span>
          <div>
          <button onClick={() => handleEdit(t.id, t.text)}
             style={{
                 padding: "4px 8px",
                 backgroundColor: "blue",
                 color: "white",
                 border: "none",
                 borderRadius: "4px",
                 marginRight: "5px",
                }}
            >Edit</button>
          <button onClick={() => handleDelete(t.id)}
             style={{
                        padding: "4px 8px",
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                      }}
            >Delete</button>
          </div>
          </>
        )}
        
      </li>
    ))
     )}
   </ul>
    </div>
  );
}

export default App;
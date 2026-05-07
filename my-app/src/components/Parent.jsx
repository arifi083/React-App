import React, { useState } from "react";
import TodoList from "./TodoList";
import TodoInput from "./TodoInput ";


function Parent() {
   const [todos,setTodos] = useState([]);
   const addTodo = (text) => {
      setTodos([...todos,text]);
   };
  

  return (
    <div>
      <h1> Todo App</h1>
       <TodoInput addTodo={addTodo} />
       <TodoList todos={todos} />
     
       
    </div>
  );

}


export default Parent;
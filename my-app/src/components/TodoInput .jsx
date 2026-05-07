import React, { useState } from 'react'

function TodoInput({addTodo}){
    const [text,setText] = useState("");

     const handleSubmit = () => {
        addTodo(text);
        setText("");
     }



  return (
    <div>
        <input type ="text" value={text} onChange={(e) => setText(e.target.value)}/> 
        <button onClick={handleSubmit}> Add </button>
      
    </div>
  )
}

export default TodoInput 

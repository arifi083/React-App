import React from 'react'

function TodoList({todos}){

  return (
    <div>
        
            {todos.map((todo,index) =>(
               <p key ={index}>{todo}</p>
            ))}
        
       
      
    </div>
  )
}

export default TodoList

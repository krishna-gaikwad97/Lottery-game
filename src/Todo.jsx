import React, { useState } from 'react';
import {v4 as uuidv4} from 'uuid';
export default function Todo(){

     let[todo,settodo]=useState([{task:"simple task",id:uuidv4(),isDone:false}]);
     let[newTodo,setnewTodo]=useState("");

     let addNewtask=()=>{
        settodo((prevtodo)=>{
            return [...prevtodo,{task:newTodo,id:uuidv4(),isDone:false}];
        });
        setnewTodo("");
     }
     let updateNewtask=(event)=>{
        setnewTodo(event.target.value);
     }
     let deletetodo=(id)=>{
        settodo(todo.filter((todo)=>todo.id!==id));
        
     }
    let isDone=(id)=>{
        settodo((prevTodo)=>
        prevTodo.map((todo)=>{
            if(todo.id===id){
                return {...todo,isDone:true,};
            }else{
                return todo;
            }
        })
    );
    }



    return (
        <div>
            <input type="text" placeholder='Enter todo here' value={newTodo} onChange={updateNewtask}/>
            <br></br>
            <button onClick={addNewtask}>Add Todo</button>
            <br></br>
            <br></br>
            <h4>Yours Todos:</h4>
            <ul>
                {todo.map((todo) => <li key={todo.id}>
                    <span style={todo.isDone ?{textDecorationLine:"line-through"}:{}}>{todo.task}</span>
                    &nbsp;
                    <button onClick={() => deletetodo(todo.id)}>Delete</button>
                    <button onClick={() => isDone(todo.id)}>Done</button>
                </li>)}
            </ul>
        </div>
    )



}


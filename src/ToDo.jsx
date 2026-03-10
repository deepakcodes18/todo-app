import { useState } from "react"
import { v4 as uuidv4 } from 'uuid'; 
import "./ToDo.css";

export default function ToDo(){
    let [todos,setTodos]=useState([{task:"sample-task", id: uuidv4(), isDone:false}]);
    let [newTodo,setNewTodo] = useState("");

    let addNewTask = ()=>{
        setTodos((prevTodos) =>{
            return [...prevTodos,{task:newTodo, id: uuidv4(),isDone:false}];
        })
            
        setNewTodo("");
    };

    let updateTodoValue = (event) =>{
        setNewTodo(event.target.value);
    };

    let deleteTodo = (id) => {
        setTodos((prevTodos) =>  todos.filter((prevTodos)=> prevTodos.id !=id));
    };

    let markAllDone = () => {
        setTodos((prevtodos) => (
            prevtodos.map((todo) => {
                return {
                    ...todo,
                    isDone:true
                }
            })
        ));
    }

    let markAsDone = (id) => {
        setTodos((prevtodos) => (
            prevtodos.map((todo) => {
                if (todo.id == id){
                    return {
                    ...todo,
                    isDone:true
                    }
                }else {
                    return todo;
                }
                
            })
        ));
    }
    return(<div className="todo-container">
        <h1>ToDo List</h1>
        <br></br>
        <br></br>
        <br></br>
        <input  className="todo-input" placeholder="add a task" value={newTodo} onChange={updateTodoValue}></input>
        <br></br>
        <button  className="add-btn" onClick={addNewTask}>Add Task</button>
        <br></br>
        <hr></hr>
        <ul className="todo-list">
            {todos.map((todo) =>(
                <li className="todo-item" key={todo.id}>
                    <span className={todo.isDone ? "done" : ""}>
                        {todo.task}
                    </span>&nbsp;
                    &nbsp;
                    <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
                    <button className="done-btn" onClick={() => markAsDone(todo.id)}>Mark As Done</button>
                </li>
            ))}
        </ul>
        <br></br>
        <button className="mark-all" onClick={markAllDone}>Mark All as Done </button>
    </div>)
}  
import { useState } from "react";
import './TodoList.css'

function TodoList (){
    const [tasks,setTasks] = useState(["Breakfast","Walk Dog","Take a Shower"])
    const [newtasks, setNewTasks] = useState("")
    function handleEvent(event){
        setNewTasks(event.target.value)
    }
    function addtask(){
        if(newtasks!==''){
        setTasks(t=>[...t,newtasks])
        setNewTasks("")
        }

    }
    function deleted(index){
        const updateNew = tasks.filter((_,i)=> i!= index)
        setTasks(updateNew)

    }
    function moveup(index){
        const updateNew = [...tasks]
        if(index>0){
        [updateNew[index],updateNew[index-1]] = [updateNew[index-1],updateNew[index]]
        setTasks(updateNew) 
        }

    }
    function movedown(index){
         const updateNew = [...tasks]
        if(index<tasks.length-1){
        [updateNew[index],updateNew[index+1]] = [updateNew[index+1],updateNew[index]]
        setTasks(updateNew) 
        }



    }
    return(
        <div className="totaldiv">
            <h1 className="title">To-Do List</h1>
            <input  className="input"placeholder="Enter a text" onChange={handleEvent} value={newtasks}/>
            <button className="add" onClick={addtask}>Add</button>
            <ol>
                {tasks.map((task,index)=>
                <li className="invi" key={index}>
                    
                    <span className="display"><b>{task}</b>
                    <div className="buttondiv">
                    <button className="delete" onClick={()=>deleted(index)}>Delete</button>
                    <button className="up" onClick={()=>moveup(index)}>👆</button> 
                    <button className="down" onClick={()=>movedown(index)}>👇</button> 
                    </div>
                    </span>

                </li>
                )}
            </ol>
        </div>
    )

}
export default TodoList
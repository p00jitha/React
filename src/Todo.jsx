import {useState} from 'react';

function Todo(){
    const [task,setTask] = useState("");
    const [todos, setTodos] = useState([]);
    const [editIndex, setEditIndex] = useState(-1);
    const [editTask, setEditTask] = useState("");

    function handleSubmit(){
        if (!task.trim()) return;
        setTodos([...todos,task]);
        setTask("");
    }

    const handleEdit = (index) =>{
        setEditTask(todos[index]);
        setEditIndex(index);
    }

    function handleDelete(index){
        setTodos(todos.filter((todo,i) => i !== index));
    }

    function handleEditSubmit(index){
        const updatedTodos = todos.map((todo,i) => {
            if(i === index){
                return editTask;
            }
            return todo;
        });
        setTodos(updatedTodos);
        setEditIndex(-1);
        setEditTask("");
    }
    return(
        <>
        <input type="text" value={task} onChange={(e)=> setTask(e.target.value)}/>
        <br/>
        <button onClick={handleSubmit}>Add Task</button>
        <ul>
            {todos.map((todo,index) => <>
            <li key={index}>{todo}</li>
            {editIndex !== index && <button onClick={() => handleEdit(index)}>Edit</button>}
            { editIndex === index ? <>
            <input type="text" value={editTask} onChange={(e) => setEditTask(e.target.value)}/>
            <button onClick={() => handleEditSubmit(index)}>Update</button>
            </> : null }
            <button onClick={() => handleDelete(index)}>Delete</button>
            </>)}
        </ul>
        </>
    )
}

export default Todo;
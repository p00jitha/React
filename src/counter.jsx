import { useState } from 'react'
import './App.css'

function Counter() {
    const [count,setCount] = useState(0);
    function handleCount(){
        // setCount(count+1);
        // setCount(count+1); both updates use the same state value.

        setCount(prev => prev +1); // functional updates
        setCount(prev => prev+1);  // both updates use the updated state value. prev is the previous state value.
    }
    return (
        <>
        <div>Count : {count}</div>
        <p></p>
        <button onClick={handleCount}>Set Count</button>
        </>
    )
}

export default Counter;
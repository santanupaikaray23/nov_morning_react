import React,{useState} from 'react';

function HookComponent(){
    const [title] = useState('Hooks App')
    const [count] = useState(0)

    const updateCount = () => {

    }
    
    return(
        <div>
            <h1>{title}</h1>
            <h2>{count}</h2>
            <button onClick={updateCount}>Counter</button>
        </div>

    )
}

export default HookComponent
import React, { useState } from 'react'
import './counter.css'

const Counter = () => {
    const [counter, setcounter] = useState(0)
    return (
        <div className='counter'>
            <h1>Counter: {counter}</h1>
            <div>
                <button onClick={() => { setcounter(counter + 1) }}>Increment</button>
                <button onClick={() => { setcounter(counter - 1) }}>Decrement</button>
                <button onClick={() => { setcounter(0) }}>Reset</button>
            </div>
        </div>
    )
}

export default Counter

import { useState } from 'react';

const Counter = () => {
    const [ count, setCount ] = useState( 0 ); {/*valor inicial de Counter es 0*/}

    return (
        <div>
            <h1>Counter</h1>
            <p>El contador esta en: { count }</p>
            <button onClick = { () => setCount( count + 1 ) }>Increment</button>
            <button onClick = { () => setCount( count - 1 ) }>Decrement</button>
        </div>
    );
}

export default Counter;
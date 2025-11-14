import React, { useState, useCallback } from 'react';
import { use } from 'react';

const Child = React.memo( ( {count} ) => {   
    console.log( 'Render: Child' );
    return <p>Counter: { count }</p>
} )

function CounterWithCallback() {
    const [ count, setCount ] = useState(0);

    const increment = useCallback( () => {
        setCount( prev => prev + 1 );
    } );

    return (
        <div>
            <button onClick = { increment }>Increment</button>
            <Child count = { count } />
        </div>
    );
}

export default CounterWithCallback;
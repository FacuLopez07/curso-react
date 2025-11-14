import React, { useState, useMemo } from 'react';

const Child = React.memo( ( {count} ) => {   
    console.log( 'Render: Child' );
    return <p>Counter: { count }</p>
} )

function ExpensiveCalculation( { num } ) {
    const result = useMemo( () => {
        console.log( 'Calculating... ' );
        return num * 2;
    }, [num] );

    return <p>Result: { result }</p>
}

function CounterWithReactMemo() {
    const [ count, setCount ] = useState(0);

    return (
        <div>
            <button onClick = { () => setCount( prev => prev + 1 ) }>Increment</button>
            <Child count = { count } />
            <ExpensiveCalculation num = { count } />
        </div>
    );
}

export default CounterWithReactMemo;
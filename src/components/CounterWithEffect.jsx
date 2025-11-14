import { useState, useEffect } from 'react';

const CounterWithEffect = () => {
    const [ count, setCount ] = useState( 0 ); {/*valor inicial de Counter es 0*/}

    useEffect( () => {
        console.log( `Counter has been changed to: ${ count }` );
    }, [ count ] ); {/*dependencias: solo se ejecuta cuando count cambia */}

    return (
        <div>
            <h1>Counter</h1>
            <p>El contador esta en: {count}</p>
            <button onClick = { () => setCount( count + 1 ) }>Increment</button>
        </div>
    );
}

export default CounterWithEffect;
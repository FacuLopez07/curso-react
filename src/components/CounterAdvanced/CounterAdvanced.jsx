import { useReducer } from 'react';

const reducer = ( state, action ) => {
    switch ( action.type ) {
        case 'increment':
            return { count: state.count + 1 };
        case 'decrement':
            return { count: state.count - 1 };
        default:
            return state;
    }
}

const CounterAdvanced = () => {
    const [ state, dispatch ] = useReducer( reducer, { count: 0 } );

    return (
        <div>
            <h1>Counter: { state.count }</h1>
            <button onClick = { () => dispatch ( { type: 'increment' } ) }>increment</button>
            <button onClick = { () => dispatch ( { type: 'decrement' } ) }>decrement</button>
        </div>
    );
};

export default CounterAdvanced;
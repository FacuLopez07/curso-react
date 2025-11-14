import { useState, useEffect } from 'react';

const UserListWithLoading = () => {
    const [ users, setUsers ] = useState([]); {/*definimos un estado para almacenar la respuesta*/}
    const [ isLoading, setIsLoading ] = useState(true); {/*definimos un estado para almacenar el estado de carga*/}
    const [ error, setError ] = useState(null); {/*definimos un estado para almacenar el error*/}

    useEffect( () => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users')
                if ( !response.ok ) {
                    throw new Error( 'Server response was not ok' );
                }
                const data = await response.json();
                setUsers( data );
            } catch ( error ) {
                setError( error );
            } finally {
                setIsLoading( false );
            }
        }
        
        {/*llamamos a la funcion nuevamente*/}
        fetchUsers();
    }, []); 

    if ( isLoading ) {
        return <p>Loading...</p>;
    }

    if ( error ) {
        return <p>Error: { error.message }</p>;
    }

    return (
        <div>
            <h1>User List</h1>
            <ul>
                { users.map( ( user ) => (
                    <li key = { user.id }>{ user.name } / { user.address.city }</li>
                ) ) }
            </ul>
        </div>
    );
}

export default UserListWithLoading;
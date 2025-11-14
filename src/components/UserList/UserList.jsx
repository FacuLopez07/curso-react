import { useState, useEffect } from 'react';

const UserList = () => {
    const [ users, setUsers ] = useState([]); {/*definimos un estado para almacenar la respuesta*/}

    useEffect( () => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json()) 
            .then(data => setUsers(data))
            .catch(error => console.error( 'Error fetching data: ', error ));
    }, []); 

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

export default UserList;
import { useState } from 'react';

const NameForm = () => {
    const [ name, setName ] = useState( '' ); {/*valor inicial= vacio*/}

    return (
        <div>
            <input 
            type = "text"
            placeholder = 'Enter your name'
            value = { name }
            onChange = { ( event ) => setName( event.target.value ) }
            /> {/*detecta el cambio*/}
            <p>Hi, { name || 'human' }!</p>
        </div>
    );
}

export default NameForm;
import { useState } from 'react';

{/*cuando hablamos de algo que cambia entre 1 y 0 es un toggle*/}
const ToggleButton = () => {
    {/*buena practica: cuando se usa 'is'Algo, estamos hablando de booleanos*/}
    const [ isActive, setIsActive ] = useState( false ); //false = valor inicial es inactivo

    return (
        <button onClick = { () => setIsActive( !isActive ) }>
            { isActive ? 'Activo' : 'Inactivo' } {/*con cada cambio de estado, cambia el texto del boton*/}
        </button>
    );
};

export default ToggleButton;
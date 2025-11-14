const StasticComponent = () => {
    const items = [ "manzana", "pera", "uva"];

    return (
        <ul>
            { items.map( ( item, index ) => (
                <li key = { index }>{ item }</li>
            ) ) }
        </ul>
    );
}

export default StasticComponent;
import { useState, useEffect } from 'react';

const SearchPosts = () => {
    const [ query, setQuery ] = useState( '' );
    const [ posts, setPosts ] = useState( [] );

    useEffect( () => {
        fetch('https://jsonplaceholder.typicode.com/posts?title_like=' + query)
            .then(response => response.json()) 
            .then(data => setPosts(data))
            .catch(error => console.error( 'Error fetching data: ', error ));
    }, [ query ]); {/*con la dependencia, se ejecuta el useEffect cada vez que cambia la query*/}
    {/*${} = template literals de JS*/}

    return (
        <div>
            <h1>User List</h1>
            <input 
            type="text" 
            placeholder='Search posts'
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            />
            <ul>
                { posts.map( ( posts ) => (
                    <li key = { posts.id }>{ posts.title }</li>
                ) ) }
            </ul>
        </div>
    );
}

export default SearchPosts;
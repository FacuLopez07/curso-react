import { useContext, createContext, useState } from 'react';

import Card from './components/Card/Card';
import Counter from './components/Counter';
import ToggleButton from './components/TaggleButton';
import NameForm from './components/NameForm';
import CounterWithEffect from './components/CounterWithEffect';
import Button from './components/Button/Button';
import StaticComponent from './components/StaticComponent/StaticComponent';
import UserList from './components/UserList/UserList';
import UserListWithLoading from './components/UserListWithLoading/UserListWithLoading';
import SearchPosts from './components/SearchPosts/SearchPosts';
import CounterAdvanced from './components/CounterAdvanced/CounterAdvanced';
import CounterWithCustomHook from './components/CounterWithCustomHook/CounterWithCustomHook';
import CounterWithReactMemo from './components/CounterWithReactMemo/CounterWithReactMemo';
import CounterWithCallback from './components/CounterWithCallback/CounterWithCallback';
import './App.css';

{/*variable de contexto*/}
const ThemeContext = createContext( 'light' );

function ThemeProvider({ children }) {
    const [ theme, setTheme ] = useState( 'light' );

    const toggleTheme = () => {
        setTheme( ( prevTheme ) => ( prevTheme === 'light' ? 'dark' : 'light' ) );
    }

    return (
        <ThemeContext.Provider value = { { theme, toggleTheme } }>
            { children }
        </ThemeContext.Provider>
    );
}

function ThemeButton() {
    const { theme, toggleTheme } = useContext( ThemeContext );

    return (
        <button 
            onClick = { toggleTheme }
            style = { { 
                backgroundColor: theme === 'light' ? 'white' : 'black', 
                color: theme === 'light' ? 'black' : 'white' 
            }}
        >
            Cambiar tema
        </button>
    );
}

function App() {

        <section>
            {/* Card Section 
            <h1>Card Section</h1>
            <Card title = "First Card title" description = "This is the first card description" />
            <Card title = "Second Card title" description = "This is the second card description" />
            */}

            {/* Counter Section 
            <h1>Counter Section</h1>
            <Counter />
            */}

            {/* ToggleButton Section
            <h1>ToggleButton Section</h1>
            <ToggleButton />
            */}

            {/* NameForm Section
            <h1>NameForm Section</h1>
            <NameForm />
            */}

            {/* CounterWithEffect Section
            <h1>CounterWithEffect Section</h1>
            <CounterWithEffect />
            */}

            {/* StyledButton Section 
            <h1>StyledButton Section</h1>
            <Button blue>Azul</Button>
            <Button><p>Gris</p></Button>
            */}

            {/* StaticComponent Section 
            <h1>StaticComponent Section</h1>
            <StaticComponent />
            */}

            {/* UserList Section 
            <h1>UserList Section</h1>
            <UserList />
            */}

            {/* SearchPosts Section 
            <h1>SearchPosts Section</h1>
            <SearchPosts />
            */}

            {/* CounterAdvanced Section
            <h1>CounterAdvanced Section</h1>
            <CounterAdvanced />
            */}

            {/* UserListWithLoading Section 
            <h1>UserListWithLoading Section</h1>
            <UserListWithLoading />
            */}

            {/* CounterWithCustomHook Section
            <h1>CounterWithCustomHook Section</h1>
            <CounterWithCustomHook />
            */}

            {/* CounterWithReactMemo Section
            <h1>CounterWithReactMemo Section</h1>
            <CounterWithReactMemo />
            */}

            {/* CounterWithCallback Section
            <h1>CounterWithCallback Section</h1>
            <CounterWithCallback />
            */}
        
        </section>
}

export default App;
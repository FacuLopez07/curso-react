import React from 'react';
import './Card.scss';
//import styles from './Card.module.css';
import styles from './Card.module.scss';

const Card = ({ title, description }) => {
    return (
        <div className = { `card ${ styles.card }` }>
            <h2>{ title }</h2>
            <p>{ description }</p>
        </div>
    );
}

export default Card;
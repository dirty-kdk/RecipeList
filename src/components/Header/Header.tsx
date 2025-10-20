import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

export const Header = () => {
    return (
        <header className={styles.header}>
            <nav>
                <NavLink
                    to="/"
                    className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
                >
                    Главная
                </NavLink>
                <NavLink
                    to="/favorites"
                    className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
                >
                    Избранное
                </NavLink>
            </nav>
        </header>
    )
}
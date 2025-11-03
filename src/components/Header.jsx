import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <h1>Панель настроек</h1>
      <nav>
        <NavLink to='/' className={({ isActive }) => isActive ? 'active-link' : ''}>Профиль</NavLink>
        <NavLink to='/appearance' className={({ isActive }) => isActive ? 'active-link' : ''}>Внешний вид</NavLink>
      </nav>
    </header>
  );
};

export default Header;
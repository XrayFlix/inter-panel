import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const AppearancePage = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <h2>Настройки внешнего вида</h2>
      <p>Текущая тема: {theme}</p>
      <button onClick={toggleTheme}>Сменить тему</button>
    </div>
  );
};

export default AppearancePage;
import React, { useState, useEffect } from 'react';

const ProfilePage = () => {
  const [userName, setUserName] = useState('');
  const [userBio, setUserBio] = useState('');

  useEffect(() => {
    document.title = userName ? `Профиль: ${userName}` : 'Профиль';
  }, [userName]);

  const handleNameChange = (event) => {
    setUserName(event.target.value);
  };

  const handleBioChange = (event) => {
    setUserBio(event.target.value);
  };

  return (
    <div>
      <h2>Редактирование профиля</h2>
      <form>
        <input type='text' placeholder='Имя' value={userName} onChange={handleNameChange} />
        <textarea placeholder='Биография' value={userBio} onChange={handleBioChange} />
        <button type='submit'>Сохранить</button>
      </form>
      <div>
        <h3>Предпросмотр:</h3>
        <p>Имя: {userName || 'не указано'}</p>
        <p>Биография: {userBio || 'не указана'}</p>
      </div>
    </div>
  );
};

export default ProfilePage;
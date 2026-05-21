import { useNavigate } from 'react-router-dom';
import { Button } from './Button'; 

function Header() {
  const navigate = useNavigate();

  return (
    <header>
      <nav className="flex items-center justify-between flex-wrap bg-gray-200 p-8 gap-4">
        <Button
          size="middle"
          color="primary"
          title="На главную страницу"
          onClick={() => navigate('/')}
        />
        <Button
          size="middle"
          color="primary"
          title="Войти"
          onClick={() => navigate('/Login')}
        />
        <Button
          size="middle"
          color="primary"
          title="Регистрация"
          onClick={() => navigate('/Sign')}
        />
        <Button
          size="middle"
          color="primary"
          title="Контакты"
          onClick={() => navigate('/contacts')}
        />
        <Button
          size="middle"
          color="primary"
          title="О нас"
          onClick={() => navigate('/about')}
        />
        <Button
          size="middle"
          color="primary"
          title="Отзывы"
          onClick={() => navigate('/comment')}
        />
      </nav>
    </header>
  );
}

export default Header;
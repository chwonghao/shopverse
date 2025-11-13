import { useNavigate } from 'react-router-dom';

const useLogoutHandler = (handleLogout) => {
  const navigate = useNavigate();

  const confirmAndLogout = () => {
    const confirmed = window.confirm('Bạn có chắc chắn muốn đăng xuất không?');
    if (confirmed) {
      handleLogout();
      navigate('/');
    }
  };

  return confirmAndLogout;
};

export default useLogoutHandler;

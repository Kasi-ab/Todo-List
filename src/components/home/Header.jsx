import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { useNavigate } from 'react-router-dom';
import { useUserInfo } from '../../recoil/userInfoAtom';

const Header = ({ onNewTask, completedCount, totalCount }) => {
  const { logout } = useUserInfo();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch('/api/logout/', { method: 'POST' });
    } catch (err) {
      // ignore
    }
    logout();
    navigate('/login');
  };

  return (
    <div className="home-header">
      <h1 className="header-logo-text">TodoX</h1>
      <div className="header-right">
        <button className="new-task-btn" onClick={onNewTask}>
          <AddIcon /> New
        </button>
        <button className="logout-btn" onClick={handleLogout} title="Logout">
          <LogoutRoundedIcon fontSize="small" />
        </button>
      </div>
    </div>
  );
};

export default Header;
import { AuthContext } from '../contexts/AuthContext';
import { useContext, useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UserProfileMenu = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);

  if (!auth || !auth.user) return null;

  const { user, logout } = auth;

  const toggleMenu = () => setOpen((prev) => !prev);

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate('/login');
  };

  const getInitial = () => {
    if (user.name) return user.name[0].toUpperCase();
    if (user.email) return user.email[0].toUpperCase();
    return '?';
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !(menuRef.current as any).contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        onClick={toggleMenu}
        className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-300 bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-700"
      >
        {user.image ? (
          <img
            src={user.image}
            alt="User avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          <span>{getInitial()}</span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-50">
          <div className="py-1">
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfileMenu;

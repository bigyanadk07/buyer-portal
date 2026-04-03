import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-stone-800 bg-charcoal-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-sm bg-gold-400 flex items-center justify-center">
            <span className="text-charcoal-950 text-xs font-bold font-display">B</span>
          </div>
          <span className="font-display text-lg font-semibold tracking-wide text-stone-100">
            Buyer<span className="text-gold-400">Portal</span>
          </span>
        </div>

        {/* User info + logout */}
        {user && (
          <div className="flex items-center gap-5">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-stone-200 font-body">{user.name}</p>
              <p className="text-xs text-stone-500 uppercase tracking-widest font-body">{user.role}</p>
            </div>
            <div className="w-px h-8 bg-stone-800" />
            <button
              onClick={handleLogout}
              className="text-xs tracking-widest uppercase font-body text-stone-400 hover:text-gold-400 transition-colors duration-200"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
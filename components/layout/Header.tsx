import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/index';
import { logout } from '../../store/slices/authSlice';

const Header: React.FC = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchValue, setSearchValue] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      console.log('Searching for:', searchValue);
      // Implement search logic here
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setIsUserMenuOpen(false);
    navigate('/login');
  };
  
  // Close user menu on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userMenuRef]);


  const isActive = (path: string) => location.pathname === path ? 'text-primary font-bold' : 'text-text-secondary hover:text-text-primary';

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-border h-16 z-50">
      <div className="flex items-center justify-between h-full px-6">
        {/* Logo & Desktop Nav */}
        <div className="flex items-center space-x-8">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-primary rounded group-hover:rotate-12 transition-transform"></div>
            <span className="text-xl font-bold text-text-primary">风尚集</span>
          </Link>
          
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className={`${isActive('/')} transition-colors text-sm`}>首页</Link>
            <Link to="/" className={`${isActive('/')} transition-colors text-sm`}>服装款式</Link>
            <Link to="/materials" className={`${isActive('/materials')} transition-colors text-sm`}>素材库</Link>
            <Link to="/about" className={`${isActive('/about')} transition-colors text-sm`}>关于我们</Link>
          </nav>
        </div>

        {/* Global Search (Desktop) */}
        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative group">
            <input 
              type="text" 
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={handleSearch}
              placeholder="搜索服装款式、图案面料..." 
              className="w-full h-10 pl-10 pr-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm transition-all"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted group-hover:text-primary transition-colors"></i>
          </div>
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          <button className="p-2 hover:bg-accent rounded-lg transition-colors text-text-secondary">
            <i className="fas fa-bell"></i>
          </button>
          
          {isAuthenticated ? (
            <div className="relative" ref={userMenuRef}>
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-2 px-2 py-1 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center overflow-hidden border border-border">
                   {user?.avatar ? <img src={user.avatar} alt="User" className="w-full h-full object-cover"/> : <i className="fas fa-user text-text-muted text-sm"></i>}
                </div>
                <span className="hidden sm:inline text-text-secondary text-sm font-medium">{user?.username}</span>
                <i className={`fas fa-chevron-down text-xs text-text-muted transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`}></i>
              </button>
              {isUserMenuOpen && (
                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-1 border border-border animate-fade-in-fast">
                   <div className="px-4 py-2 border-b border-border">
                     <p className="text-sm font-medium text-text-primary truncate">{user?.username}</p>
                     <p className="text-xs text-text-muted truncate">{user?.email}</p>
                   </div>
                   <Link to="/collection" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-text-secondary hover:bg-accent transition-colors w-full text-left"><i className="far fa-star w-6"></i>我的收藏</Link>
                   <Link to="#" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-text-secondary hover:bg-accent transition-colors w-full text-left"><i className="far fa-user-circle w-6"></i>个人资料</Link>
                   <div className="border-t border-border my-1"></div>
                   <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-accent transition-colors"><i className="fas fa-sign-out-alt w-6"></i>退出</button>
                 </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium">
              <span>登录</span>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-border absolute top-16 left-0 right-0 p-4 shadow-lg animate-fade-in">
          <div className="mb-4">
             <input 
              type="text" 
              placeholder="搜索..." 
              className="w-full h-10 pl-4 pr-4 border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
            />
          </div>
          <nav className="flex flex-col space-y-3">
            <Link to="/" className="text-text-primary font-medium py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>首页</Link>
            <Link to="/" className="text-text-primary font-medium py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>服装款式</Link>
            <Link to="/materials" className="text-text-secondary py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>素材库</Link>
            <Link to="/about" className="text-text-secondary py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>关于我们</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../store/slices/authSlice';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      // Simulate API call and success
      console.log('Logging in...', { email });
      dispatch(login({
        id: '1',
        username: email.split('@')[0], 
        email: email,
        avatar: 'https://s.coze.cn/image/ELJx-B7Eg-w/' // Mock avatar
      }));
      navigate('/');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex justify-center bg-gray-50 items-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 border border-border">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded mx-auto mb-4"></div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">欢迎回来</h1>
          <p className="text-text-muted">登录您的账号，继续探索风尚集</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-secondary">用户名或邮箱</label>
            <input 
              type="text" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="请输入用户名或邮箱" 
              className="w-full h-11 px-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
              required
            />
          </div>
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-text-secondary">密码</label>
              <a href="#" className="text-xs text-primary hover:underline">忘记密码？</a>
            </div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码" 
              className="w-full h-11 px-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <input type="checkbox" id="remember-me" className="rounded border-border text-primary focus:ring-primary h-4 w-4" />
            <label htmlFor="remember-me" className="text-sm text-text-secondary select-none">记住我</label>
          </div>
          
          <button 
            type="submit" 
            className="w-full h-11 bg-primary text-white rounded-lg font-medium hover:bg-gray-800 transition-all transform active:scale-[0.99] shadow-md shadow-primary/20"
          >
            登录
          </button>
          
          <div className="text-center mt-6 text-sm">
            <span className="text-text-secondary">还没有账号？</span>
            <Link to="/register" className="text-primary hover:underline font-medium ml-1">立即注册</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
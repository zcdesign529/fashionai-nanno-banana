import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreement: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { username, email, password, confirmPassword, agreement } = formData;

    if (!username || !email || !password || !confirmPassword) {
      alert('请填写所有必填字段');
      return;
    }

    if (password !== confirmPassword) {
      alert('两次输入的密码不一致');
      return;
    }

    if (!agreement) {
      alert('请阅读并同意用户协议和隐私政策');
      return;
    }

    // Simulate registration
    console.log('Registering user:', { username, email, password });
    alert('注册成功，请登录');
    navigate('/login');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex justify-center bg-gray-50 items-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 border border-border">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded mx-auto mb-4"></div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">创建账号</h1>
          <p className="text-text-muted">加入风尚集，探索更多服装款式素材</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-secondary">用户名</label>
            <input 
              type="text" 
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="请输入用户名" 
              className="w-full h-11 px-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
              required
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-secondary">邮箱</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="请输入邮箱地址" 
              className="w-full h-11 px-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
              required
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-secondary">密码</label>
            <input 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="请设置密码" 
              className="w-full h-11 px-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
              required
            />
            <p className="text-xs text-text-muted">密码至少包含8个字符</p>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-secondary">确认密码</label>
            <input 
              type="password" 
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="请再次输入密码" 
              className="w-full h-11 px-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
              required
            />
          </div>

          <div className="flex items-start space-x-2 pt-2">
            <input 
              type="checkbox" 
              id="agreement" 
              name="agreement" 
              checked={formData.agreement}
              onChange={handleChange}
              className="mt-1 rounded border-border text-primary focus:ring-primary h-4 w-4" 
              required
            />
            <label htmlFor="agreement" className="text-sm text-text-secondary select-none leading-tight">
              我已阅读并同意 <a href="#" className="text-primary hover:underline">用户协议</a> 和 <a href="#" className="text-primary hover:underline">隐私政策</a>
            </label>
          </div>
          
          <button 
            type="submit" 
            className="w-full h-11 bg-primary text-white rounded-lg font-medium hover:bg-gray-800 transition-all transform active:scale-[0.99] shadow-md shadow-primary/20"
          >
            注册
          </button>
          
          <div className="text-center mt-6 text-sm">
            <span className="text-text-secondary">已有账号？</span>
            <Link to="/login" className="text-primary hover:underline font-medium ml-1">立即登录</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
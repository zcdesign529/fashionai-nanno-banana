import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-border pt-12 pb-8 mt-auto">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-primary rounded"></div>
              <span className="text-lg font-bold text-text-primary">风尚集</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              AIGC时尚设计-创作-交易平台，连接全球设计师、品牌和消费者。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-text-secondary hover:text-primary"><i className="fab fa-weixin"></i></a>
              <a href="#" className="text-text-secondary hover:text-primary"><i className="fab fa-weibo"></i></a>
              <a href="#" className="text-text-secondary hover:text-primary"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-text-primary mb-4">平台服务</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><Link to="/" className="hover:text-primary">服装款式</Link></li>
              <li><a href="#" className="hover:text-primary">图案素材</a></li>
              <li><a href="#" className="hover:text-primary">AI 设计工具</a></li>
              <li><a href="#" className="hover:text-primary">趋势报告</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-primary mb-4">关于我们</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><Link to="/about" className="hover:text-primary">公司简介</Link></li>
              <li><a href="#" className="hover:text-primary">加入我们</a></li>
              <li><a href="#" className="hover:text-primary">合作伙伴</a></li>
              <li><a href="#" className="hover:text-primary">联系方式</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-primary mb-4">联系客服</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><i className="fas fa-phone mr-2 text-xs"></i> 400-123-4567</li>
              <li><i className="fas fa-envelope mr-2 text-xs"></i> support@fengshangji.com</li>
              <li><i className="fas fa-clock mr-2 text-xs"></i> 周一至周日 9:00-21:00</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-text-muted">
          <p>&copy; {new Date().getFullYear()} 风尚集. All rights reserved.</p>
          <div className="flex space-x-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-text-secondary">隐私政策</a>
            <a href="#" className="hover:text-text-secondary">服务条款</a>
            <a href="#" className="hover:text-text-secondary">Cookie 设置</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
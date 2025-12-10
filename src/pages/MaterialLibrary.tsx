import React from 'react';

const MOCK_MATERIALS = [
  { id: 1, name: "复古玫瑰花卉图案", image: "https://s.coze.cn/image/Ie1Plwl-geg/", tag: "花卉" },
  { id: 2, name: "精梳纯棉面料", image: "https://s.coze.cn/image/1qT-kGVvjXc/", tag: "纯棉" },
  { id: 3, name: "现代几何条纹图案", image: "https://s.coze.cn/image/GORTIBEjhXY/", tag: "几何" },
  { id: 4, name: "纯羊毛保暖面料", image: "https://s.coze.cn/image/80P0XkKVUCo/", tag: "羊毛" },
  { id: 5, name: "波普艺术圆点图案", image: "https://s.coze.cn/image/rAfHa3izOFo/", tag: "波普" },
  { id: 6, name: "天然亚麻面料", image: "https://s.coze.cn/image/VWMmNeF4Rh4/", tag: "亚麻" },
  { id: 7, name: "经典豹纹动物图案", image: "https://s.coze.cn/image/Rp6WfyPLuW4/", tag: "动物纹" },
  { id: 8, name: "轻盈雪纺面料", image: "https://s.coze.cn/image/PPpgszfhyYI/", tag: "雪纺" },
  { id: 9, name: "现代抽象几何", image: "https://s.coze.cn/image/vuUu0NzPaVE/", tag: "抽象" },
  { id: 10, name: "经典牛仔面料", image: "https://s.coze.cn/image/d9ofcN5SubM/", tag: "牛仔" },
];

const MaterialLibrary: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-border px-4 md:px-8 py-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">图案面料库</h1>
          <nav className="flex items-center space-x-2 mt-2">
            <span className="text-text-muted text-sm">首页</span>
            <i className="fas fa-chevron-right text-text-muted text-xs"></i>
            <span className="text-text-primary text-sm">素材库</span>
          </nav>
        </div>
      </div>

      <div className="bg-white border-b border-border px-4 md:px-8 py-4 sticky top-16 z-40 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <select className="h-9 px-3 border border-border rounded-lg bg-white text-sm focus:border-primary outline-none">
            <option>全部类型</option>
            <option>图案</option>
            <option>面料</option>
          </select>
          <select className="h-9 px-3 border border-border rounded-lg bg-white text-sm focus:border-primary outline-none">
            <option>风格</option>
            <option>复古</option>
            <option>现代</option>
            <option>简约</option>
          </select>
          <div className="flex-1"></div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="搜索素材..." 
              className="h-9 pl-9 pr-4 border border-border rounded-lg text-sm focus:border-primary outline-none w-48 md:w-64"
            />
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-xs"></i>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {MOCK_MATERIALS.map((item) => (
            <div key={item.id} className="bg-white border border-border rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-primary px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100">
                    查看详情
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-text-primary text-sm mb-1">{item.name}</h3>
                <span className="text-xs text-text-muted bg-accent px-2 py-0.5 rounded-full">{item.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MaterialLibrary;
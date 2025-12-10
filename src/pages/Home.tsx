import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StyleCard from '../components/common/StyleCard';

// Mock Data
const MOCK_STYLES = [
  {
    id: 1,
    name: "简约休闲连衣裙",
    image: "https://s.coze.cn/image/xoOdAba23hQ/",
    tags: ["休闲", "夏季", "童装"],
    description: "简约设计，舒适面料，适合日常穿着和休闲场合。采用优质棉麻混纺，透气性极佳。",
    isFavorite: false
  },
  {
    id: 2,
    name: "经典商务西装",
    image: "https://s.coze.cn/image/Hu8py7bh9us/",
    tags: ["商务", "四季", "男装"],
    description: "经典剪裁，高品质面料，适合正式场合和商务活动。挺括有型，彰显专业形象。",
    isFavorite: true
  },
  {
    id: 3,
    name: "甜美蕾丝公主裙",
    image: "https://s.coze.cn/image/RF6-sE67d8k/",
    tags: ["甜美", "春季", "童装"],
    description: "蕾丝装饰，甜美设计，适合派对和特殊场合穿着。层层叠叠的裙摆梦幻可爱。",
    isFavorite: false
  },
  {
    id: 4,
    name: "复古格纹大衣",
    image: "https://s.coze.cn/image/aYB7CyeKrtY/",
    tags: ["复古", "冬季", "女装"],
    description: "经典格纹图案，保暖面料，复古风格设计。长款版型，气场十足。",
    isFavorite: false
  },
  {
    id: 5,
    name: "基础款纯棉T恤",
    image: "https://s.coze.cn/image/BWRpa_XW7vQ/",
    tags: ["休闲", "夏季", "中性"],
    description: "纯棉材质，舒适透气，百搭基础款设计。多色可选，衣橱必备单品。",
    isFavorite: false
  },
  {
    id: 6,
    name: "舒适家居服套装",
    image: "https://s.coze.cn/image/2-y6E_OrT0M/",
    tags: ["休闲", "四季", "家居服"],
    description: "柔软面料，宽松设计，适合居家穿着。亲肤材质，让您在家也能享受时尚。",
    isFavorite: false
  },
  {
    id: 7,
    name: "小型犬保暖外套",
    image: "https://s.coze.cn/image/whl8d7TE7Ao/",
    tags: ["休闲", "冬季", "宠物服"],
    description: "专为小型犬设计，保暖舒适，可爱造型。让您的爱宠温暖过冬。",
    isFavorite: false
  },
  {
    id: 8,
    name: "简约帆布袋",
    image: "https://s.coze.cn/image/cI7igY5wlkU/",
    tags: ["休闲", "四季", "配饰"],
    description: "环保材质，大容量设计，适合日常使用。简约印花，文艺范十足。",
    isFavorite: false
  }
];

const Home: React.FC = () => {
  const [styles, setStyles] = useState(MOCK_STYLES);
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const navigate = useNavigate();

  const toggleFavorite = (id: number) => {
    setStyles(styles.map(style => 
      style.id === id ? { ...style, isFavorite: !style.isFavorite } : style
    ));
  };

  const handleCardClick = (id: number) => {
    navigate(`/style/${id}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-white border-b border-border px-4 md:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">服装款式素材</h1>
            <nav className="flex items-center space-x-2 mt-2">
              <span className="text-text-muted text-sm">首页</span>
              <i className="fas fa-chevron-right text-text-muted text-xs"></i>
              <span className="text-text-primary text-sm">服装款式</span>
            </nav>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-text-muted text-sm">共 {styles.length} 个款式</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-border px-4 md:px-8 py-4 sticky top-16 z-40 shadow-sm">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <select className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-sm text-text-secondary cursor-pointer hover:border-gray-400 transition-colors">
                <option value="">风格</option>
                <option value="casual">休闲</option>
                <option value="business">商务</option>
                <option value="sweet">甜美</option>
                <option value="retro">复古</option>
            </select>
            <select className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-sm text-text-secondary cursor-pointer hover:border-gray-400 transition-colors">
                <option value="">季节</option>
                <option value="spring">春季</option>
                <option value="summer">夏季</option>
                <option value="autumn">秋季</option>
                <option value="winter">冬季</option>
            </select>
            <select className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-sm text-text-secondary cursor-pointer hover:border-gray-400 transition-colors">
                <option value="">主要种类</option>
                <option value="lazy-homewear">懒人家纺</option>
                <option value="petwear">宠物服</option>
                <option value="children">童装</option>
                <option value="homewear">家居服</option>
                <option value="canvas-bag">帆布袋</option>
            </select>
            <select className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-sm text-text-secondary cursor-pointer hover:border-gray-400 transition-colors">
                <option value="">性别</option>
                <option value="male">男</option>
                <option value="female">女</option>
            </select>
            <select className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-sm text-text-secondary cursor-pointer hover:border-gray-400 transition-colors">
                <option value="">尺码大小</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
                <option value="XXXL">XXXL</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-4 w-full lg:w-auto justify-between lg:justify-end">
            <select className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-sm text-text-secondary cursor-pointer">
              <option value="latest">最新发布</option>
              <option value="popular">最受欢迎</option>
              <option value="name-asc">名称 A-Z</option>
              <option value="name-desc">名称 Z-A</option>
            </select>
            
            <div className="flex items-center space-x-1 bg-accent rounded-lg p-1 border border-border">
              <button 
                onClick={() => setViewType('grid')}
                className={`p-1.5 rounded transition-all ${viewType === 'grid' ? 'bg-white shadow text-primary' : 'text-text-muted hover:text-text-primary'}`}
              >
                <i className="fas fa-th"></i>
              </button>
              <button 
                onClick={() => setViewType('list')}
                className={`p-1.5 rounded transition-all ${viewType === 'list' ? 'bg-white shadow text-primary' : 'text-text-muted hover:text-text-primary'}`}
              >
                <i className="fas fa-list"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 md:p-8">
        <div className={`grid gap-6 ${
          viewType === 'grid' 
            ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' 
            : 'grid-cols-1'
        }`}>
          {styles.map(style => (
            <div key={style.id} className={viewType === 'list' ? 'max-w-4xl mx-auto w-full' : ''}>
               {viewType === 'grid' ? (
                 <StyleCard 
                   {...style} 
                   onFavoriteToggle={toggleFavorite}
                   onClick={() => handleCardClick(style.id)}
                 />
               ) : (
                 // List View Item
                 <div 
                   onClick={() => handleCardClick(style.id)}
                   className="bg-white border border-border rounded-lg overflow-hidden flex flex-col sm:flex-row hover:shadow-md transition-shadow cursor-pointer"
                 >
                    <div className="w-full sm:w-48 h-48 sm:h-auto relative">
                      <img src={style.image} alt={style.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-bold text-text-primary mb-2">{style.name}</h3>
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleFavorite(style.id); }} 
                            className="text-text-muted hover:text-red-500"
                          >
                            <i className={`${style.isFavorite ? 'fas text-red-500' : 'far'} fa-heart text-xl`}></i>
                          </button>
                        </div>
                        <p className="text-text-secondary mb-4">{style.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {style.tags.map((tag, idx) => (
                            <span key={idx} className="px-3 py-1 bg-accent text-text-secondary text-sm rounded-full">{tag}</span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <button className="px-4 py-2 bg-primary text-white rounded hover:bg-gray-800 transition-colors text-sm">
                          查看详情
                        </button>
                      </div>
                    </div>
                 </div>
               )}
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        <div className="flex justify-center mt-12 mb-8">
          <div className="flex space-x-2 bg-white p-2 rounded-lg border border-border shadow-sm">
            <button className="w-9 h-9 flex items-center justify-center text-text-muted hover:bg-accent rounded disabled:opacity-50">
                <i className="fas fa-chevron-left text-sm"></i>
            </button>
            <button className="w-9 h-9 bg-primary text-white rounded flex items-center justify-center font-medium">1</button>
            <button className="w-9 h-9 flex items-center justify-center text-text-secondary hover:bg-accent rounded font-medium transition-colors">2</button>
            <button className="w-9 h-9 flex items-center justify-center text-text-secondary hover:bg-accent rounded font-medium transition-colors">3</button>
            <span className="w-9 h-9 flex items-center justify-center text-text-muted">...</span>
            <button className="w-9 h-9 flex items-center justify-center text-text-secondary hover:bg-accent rounded font-medium transition-colors">10</button>
            <button className="w-9 h-9 flex items-center justify-center text-text-muted hover:bg-accent rounded">
                <i className="fas fa-chevron-right text-sm"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
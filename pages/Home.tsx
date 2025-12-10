import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import StyleCard from '../components/common/StyleCard';

// Mock Data from P-STYLE_LIST.html
const styleData = [
    { id: 1, name: "简约休闲连衣裙", image: "https://s.coze.cn/image/xoOdAba23hQ/", tags: ["休闲", "夏季", "童装"], description: "简约设计，舒适面料，适合日常穿着和休闲场合", isFavorite: false },
    { id: 2, name: "经典商务西装", image: "https://s.coze.cn/image/Hu8py7bh9us/", tags: ["商务", "四季", "懒人家纺"], description: "经典剪裁，高品质面料，适合正式场合和商务活动", isFavorite: true },
    { id: 3, name: "甜美蕾丝公主裙", image: "https://s.coze.cn/image/RF6-sE67d8k/", tags: ["甜美", "春季", "童装"], description: "蕾丝装饰，甜美设计，适合派对和特殊场合穿着", isFavorite: false },
    { id: 4, name: "复古格纹大衣", image: "https://s.coze.cn/image/aYB7CyeKrtY/", tags: ["复古", "冬季", "懒人家纺"], description: "经典格纹图案，保暖面料，复古风格设计", isFavorite: false },
    { id: 5, name: "基础款纯棉T恤", image: "https://s.coze.cn/image/BWRpa_XW7vQ/", tags: ["休闲", "夏季", "童装"], description: "纯棉材质，舒适透气，百搭基础款设计", isFavorite: false },
    { id: 6, name: "舒适家居服套装", image: "https://s.coze.cn/image/2-y6E_OrT0M/", tags: ["休闲", "四季", "家居服"], description: "柔软面料，宽松设计，适合居家穿着", isFavorite: false },
    { id: 7, name: "小型犬保暖外套", image: "https://s.coze.cn/image/whl8d7TE7Ao/", tags: ["休闲", "冬季", "宠物服"], description: "专为小型犬设计，保暖舒适，可爱造型", isFavorite: false },
    { id: 8, name: "简约帆布袋", image: "https://s.coze.cn/image/cI7igY5wlkU/", tags: ["休闲", "四季", "帆布袋"], description: "环保材质，大容量设计，适合日常使用", isFavorite: false },
    { id: 9, name: "温暖针织开衫", image: "https://s.coze.cn/image/rtDW0u0KcG8/", tags: ["休闲", "秋季", "外套"], description: "柔软针织，温暖舒适，适合秋季穿着", isFavorite: false },
    { id: 10, name: "免烫商务衬衫", image: "https://s.coze.cn/image/dvol7DyMLVo/", tags: ["商务", "四季", "懒人家纺"], description: "免烫处理，挺括有型，适合商务场合", isFavorite: false },
    { id: 11, name: "运动休闲卫衣", image: "https://s.coze.cn/image/jwhL6zXjozY/", tags: ["休闲", "运动", "四季"], description: "宽松版型，舒适面料，适合运动和日常休闲", isFavorite: false },
    { id: 12, name: "牛仔背带裤", image: "https://s.coze.cn/image/wzPOSeiVS8w/", tags: ["休闲", "复古", "四季"], description: "经典牛仔材质，背带设计，复古时尚", isFavorite: false },
    { id: 13, name: "波西米亚连衣裙", image: "https://s.coze.cn/image/xZl4gY4rc4w/", tags: ["甜美", "夏季", "度假"], description: "印花设计，轻盈面料，适合度假和夏季穿着", isFavorite: false },
    { id: 14, name: "飞行员夹克", image: "https://s.coze.cn/image/GjEkXI2hZoU/", tags: ["休闲", "秋季", "外套"], description: "经典飞行员款式，保暖舒适，时尚百搭", isFavorite: false },
    { id: 15, name: "高腰阔腿裤", image: "https://s.coze.cn/image/9MGkWORTXtA/", tags: ["商务", "休闲", "四季"], description: "高腰设计，阔腿版型，修饰腿型，显瘦百搭", isFavorite: false },
    { id: 16, name: "针织毛衣", image: "https://s.coze.cn/image/sn2252V4sjY/", tags: ["休闲", "冬季", "保暖"], description: "柔软针织面料，宽松版型，保暖舒适", isFavorite: false },
    { id: 17, name: "碎花连衣裙", image: "https://s.coze.cn/image/a4QYGl4yM1Q/", tags: ["甜美", "春季", "女"], description: "清新碎花图案，轻盈面料，春季必备单品", isFavorite: false },
    { id: 18, name: "工装裤", image: "https://s.coze.cn/image/wKHM4MDSqiY/", tags: ["休闲", "中性", "四季"], description: "多口袋设计，实用功能性强，时尚百搭", isFavorite: false },
    { id: 19, name: "雪纺衬衫", image: "https://s.coze.cn/image/3hipj76ukdQ/", tags: ["甜美", "夏季", "女"], description: "轻盈雪纺材质，透视效果，优雅时尚", isFavorite: false },
    { id: 20, name: "风衣外套", image: "https://s.coze.cn/image/t-6SSNeUnCc/", tags: ["商务", "秋季", "外套"], description: "经典风衣版型，百搭时尚，适合春秋季节", isFavorite: false },
    { id: 21, name: "连帽卫衣", image: "https://s.coze.cn/image/2nnoQFX3ZwU/", tags: ["休闲", "街头", "四季"], description: "经典连帽设计，舒适面料，街头时尚必备", isFavorite: false },
    { id: 22, name: "百褶裙", image: "https://s.coze.cn/image/y-lEf9ll94k/", tags: ["甜美", "学院风", "四季"], description: "经典百褶设计，学院风格，百搭时尚", isFavorite: false },
    { id: 23, name: "皮夹克", image: "https://s.coze.cn/image/kuJIBiVEZlY/", tags: ["朋克", "秋季", "外套"], description: "经典皮夹克，朋克风格，时尚百搭", isFavorite: false },
    { id: 24, name: "吊带连衣裙", image: "https://s.coze.cn/image/hsGLlhxYRoc/", tags: ["性感", "夏季", "女"], description: "吊带设计，性感时尚，适合夏季穿着", isFavorite: false },
    { id: 25, name: "西装裤", image: "https://s.coze.cn/image/vJZ9gQNNvB0/", tags: ["商务", "修身", "四季"], description: "修身版型，适合商务场合，百搭时尚", isFavorite: false },
    { id: 26, name: "卫衣连衣裙", image: "https://s.coze.cn/image/_ft4esod6lc/", tags: ["休闲", "舒适", "四季"], description: "卫衣材质，连衣裙设计，舒适时尚", isFavorite: false },
    { id: 27, name: "牛仔外套", image: "https://s.coze.cn/image/uEP5CYM8lOY/", tags: ["休闲", "经典", "四季"], description: "经典牛仔外套，百搭时尚，适合各种场合", isFavorite: false },
    { id: 28, name: "蕾丝上衣", image: "https://s.coze.cn/image/PsVdVLODpMs/", tags: ["甜美", "夏季", "女"], description: "蕾丝材质，甜美风格，适合约会和派对", isFavorite: false },
    { id: 29, name: "运动裤", image: "https://s.coze.cn/image/fHbafYTCIic/", tags: ["运动", "休闲", "四季"], description: "宽松版型，舒适面料，适合运动和日常休闲", isFavorite: false },
    { id: 30, name: "针织开衫", image: "https://s.coze.cn/image/np9FbTjBL7Q/", tags: ["休闲", "春季", "百搭"], description: "薄款针织开衫，适合春秋季节，百搭时尚", isFavorite: false },
    { id: 31, name: "阔腿牛仔裤", image: "https://s.coze.cn/image/Y5Viqh1uNxc/", tags: ["休闲", "复古", "四季"], description: "阔腿版型，复古风格，修饰腿型", isFavorite: false },
    { id: 32, name: "抹胸连衣裙", image: "https://s.coze.cn/image/uv3OVUD6h30/", tags: ["性感", "夏季", "派对"], description: "抹胸设计，性感时尚，适合派对和特殊场合", isFavorite: false },
    { id: 33, name: "棒球服", image: "https://s.coze.cn/image/XERB82rVGbE/", tags: ["运动", "休闲", "春季"], description: "经典棒球服款式，运动风格，时尚百搭", isFavorite: false },
    { id: 34, name: "高腰牛仔裤", image: "https://s.coze.cn/image/eQslTxDpr_A/", tags: ["休闲", "修身", "四季"], description: "高腰设计，修身版型，修饰腿型", isFavorite: false },
    { id: 35, name: "真丝衬衫", image: "https://s.coze.cn/image/HMM2eU2UdNo/", tags: ["商务", "优雅", "四季"], description: "真丝材质，优雅风格，适合商务和正式场合", isFavorite: false },
    { id: 36, name: "羽绒服", image: "https://s.coze.cn/image/Nt6B9cukT2o/", tags: ["冬季", "保暖", "外套"], description: "高品质羽绒填充，保暖舒适，时尚设计", isFavorite: false },
    { id: 37, name: "连体裤", image: "https://s.coze.cn/image/WpUUwwWE_-o/", tags: ["时尚", "连体", "四季"], description: "连体设计，时尚感强，适合各种场合", isFavorite: false },
    { id: 38, name: "毛衣背心", image: "https://s.coze.cn/image/-MKmb6P7Mss/", tags: ["学院风", "秋季", "百搭"], description: "针织背心，学院风格，适合春秋季节", isFavorite: false },
    { id: 39, name: "喇叭裤", image: "https://s.coze.cn/image/BsydWD9Wg5E/", tags: ["复古", "喇叭裤", "四季"], description: "喇叭裤版型，复古风格，修饰腿型", isFavorite: false },
    { id: 40, name: "短款外套", image: "https://s.coze.cn/image/ZBn-eZ9h2IU/", tags: ["时尚", "短款", "秋季"], description: "短款设计，时尚感强，适合春秋季节", isFavorite: false },
    { id: 41, name: "T恤连衣裙", image: "https://s.coze.cn/image/130-Njsx6AM/", tags: ["休闲", "舒适", "夏季"], description: "T恤材质，连衣裙设计，舒适休闲", isFavorite: false },
    { id: 42, name: "毛呢外套", image: "https://s.coze.cn/image/Nf3qmrVV9Ms/", tags: ["冬季", "保暖", "外套"], description: "毛呢材质，保暖舒适，适合冬季穿着", isFavorite: false },
    { id: 43, name: "吊带背心", image: "https://s.coze.cn/image/IovtutSgX2E/", tags: ["基础款", "夏季", "内搭"], description: "基础款吊带背心，适合夏季和内搭", isFavorite: false },
    { id: 44, name: "哈伦裤", image: "https://s.coze.cn/image/31ZwFWP4LW4/", tags: ["休闲", "宽松", "四季"], description: "哈伦裤版型，宽松舒适，时尚百搭", isFavorite: false },
    { id: 45, name: "蕾丝连衣裙", image: "https://s.coze.cn/image/7Cx2TNUp3LA/", tags: ["甜美", "蕾丝", "派对"], description: "蕾丝材质，甜美风格，适合派对和约会", isFavorite: false },
    { id: 46, name: "棉服", image: "https://s.coze.cn/image/oY5GMJp-vaw/", tags: ["冬季", "保暖", "外套"], description: "棉质填充，保暖舒适，适合冬季穿着", isFavorite: false },
    { id: 47, name: "衬衫裙", image: "https://s.coze.cn/image/8eNmJ_YQMnc/", tags: ["简约", "衬衫裙", "四季"], description: "衬衫式连衣裙，简约风格，百搭时尚", isFavorite: false },
    { id: 48, name: "针织帽衫", image: "https://s.coze.cn/image/PDng_SpTmjE/", tags: ["休闲", "针织", "春季"], description: "针织材质，连帽设计，休闲舒适", isFavorite: false },
    { id: 49, name: "铅笔裤", image: "https://s.coze.cn/image/RnW5kX-PL5Q/", tags: ["修身", "铅笔裤", "四季"], description: "修身铅笔裤版型，修饰腿型，百搭时尚", isFavorite: false },
    { id: 50, name: "短外套", image: "https://s.coze.cn/image/AKV-b6f6c_E/", tags: ["时尚", "短款", "春季"], description: "短款设计，时尚感强，适合春秋季节", isFavorite: false },
    { id: 51, name: "运动连衣裙", image: "https://s.coze.cn/image/cXlxOy8_a7g/", tags: ["运动", "休闲", "夏季"], description: "运动材质，连衣裙设计，舒适休闲", isFavorite: false },
    { id: 52, name: "风衣", image: "https://s.coze.cn/image/5i3mcHlUa8I/", tags: ["经典", "风衣", "秋季"], description: "经典风衣款式，百搭时尚，适合春秋季节", isFavorite: false },
    { id: 53, name: "针织连衣裙", image: "https://s.coze.cn/image/fceFOmnePbc/", tags: ["针织", "修身", "秋季"], description: "针织材质，修身版型，适合春秋季节", isFavorite: false },
    { id: 54, name: "休闲裤", image: "https://s.coze.cn/image/v45KjQUWV7k/", tags: ["休闲", "宽松", "四季"], description: "宽松版型，舒适面料，适合日常休闲", isFavorite: false },
    { id: 55, name: "雪纺连衣裙", image: "https://s.coze.cn/image/n48VWUsqY1E/", tags: ["甜美", "雪纺", "夏季"], description: "雪纺材质，甜美风格，适合夏季穿着", isFavorite: false },
    { id: 56, name: "夹克", image: "https://s.coze.cn/image/iIsQ2c9UgPQ/", tags: ["时尚", "夹克", "秋季"], description: "时尚夹克设计，适合春秋季节，百搭时尚", isFavorite: false },
    { id: 57, name: "背带裙", image: "https://s.coze.cn/image/PWA3QjTbcNs/", tags: ["学院风", "背带裙", "春季"], description: "背带设计，学院风格，适合春秋季节", isFavorite: false },
    { id: 58, name: "卫衣", image: "https://s.coze.cn/image/qMGmkNkUWjI/", tags: ["休闲", "宽松", "四季"], description: "宽松版型，舒适面料，适合日常休闲", isFavorite: false },
    { id: 59, name: "阔腿裤", image: "https://s.coze.cn/image/8xaqSdBXnJ4/", tags: ["休闲", "阔腿", "夏季"], description: "阔腿版型，轻盈面料，适合夏季穿着", isFavorite: false },
    { id: 60, name: "连衣裙", image: "https://s.coze.cn/image/FQQxBkJR6Bc/", tags: ["简约", "连衣裙", "四季"], description: "简约设计，百搭时尚，适合各种场合", isFavorite: false }
];

const ITEMS_PER_PAGE = 20;

const Home: React.FC = () => {
  const [styles, setStyles] = useState(styleData);
  const [displayedStyles, setDisplayedStyles] = useState<typeof styleData>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  
  const [filters, setFilters] = useState({ style: '', season: '', category: '', gender: '', size: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

  const navigate = useNavigate();
  const observer = useRef<IntersectionObserver>();

  const filteredAndSortedStyles = useMemo(() => {
    let result = [...styles].filter(s => {
      const searchMatch = searchTerm === '' || s.name.toLowerCase().includes(searchTerm.toLowerCase());
      const styleMatch = filters.style === '' || s.tags.includes(filters.style);
      const seasonMatch = filters.season === '' || s.tags.includes(filters.season);
      const categoryMatch = filters.category === '' || s.tags.includes(filters.category);
      const genderMatch = filters.gender === '' || s.tags.includes(filters.gender);
      // Size filter logic would need size data in mock
      return searchMatch && styleMatch && seasonMatch && categoryMatch && genderMatch;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case 'popular': return (b.id % 20) - (a.id % 20); // Mock popularity
        case 'name-asc': return a.name.localeCompare(b.name);
        case 'name-desc': return b.name.localeCompare(a.name);
        case 'latest':
        default: return b.id - a.id; // Assuming higher ID is newer
      }
    });

    return result;
  }, [styles, filters, searchTerm, sortBy]);
  
  const loadMoreItems = useCallback(() => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    setTimeout(() => {
        const nextPage = page + 1;
        const newItems = filteredAndSortedStyles.slice(0, nextPage * ITEMS_PER_PAGE);
        setDisplayedStyles(newItems);
        setPage(nextPage);
        if (newItems.length >= filteredAndSortedStyles.length) {
            setHasMore(false);
        }
        setIsLoading(false);
    }, 500);
  }, [isLoading, hasMore, page, filteredAndSortedStyles]);


  useEffect(() => {
    setPage(1);
    const initialItems = filteredAndSortedStyles.slice(0, ITEMS_PER_PAGE);
    setDisplayedStyles(initialItems);
    setHasMore(filteredAndSortedStyles.length > ITEMS_PER_PAGE);
  }, [filteredAndSortedStyles]);

  const lastStyleElementRef = useCallback(node => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMoreItems();
      }
    });
    if (node) observer.current.observe(node);
  }, [isLoading, hasMore, loadMoreItems]);

  const toggleFavorite = (id: number) => {
    setStyles(currentStyles => currentStyles.map(style => 
      style.id === id ? { ...style, isFavorite: !style.isFavorite } : style
    ));
  };
  
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleCardClick = (id: number) => {
    navigate(`/style/${id}`);
  };

  return (
    <>
      <style>{`
        .masonry-grid {
          column-count: 2;
          column-gap: 1.5rem;
        }
        @media (min-width: 768px) { .masonry-grid { column-count: 3; } }
        @media (min-width: 1024px) { .masonry-grid { column-count: 4; } }
        @media (min-width: 1280px) { .masonry-grid { column-count: 5; } }
        .masonry-item {
          break-inside: avoid;
          margin-bottom: 1.5rem;
        }
        .loader {
            border: 3px solid #f3f3f3;
            border-top: 3px solid #000000;
            border-radius: 50%;
            width: 24px;
            height: 24px;
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
      `}</style>
      <div className="min-h-screen bg-white">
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
            <span className="text-text-muted text-sm">共 {filteredAndSortedStyles.length} 个款式</span>
          </div>
        </div>
        <div className="bg-white border-b border-border px-8 py-4 sticky top-16 z-40 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <input type="text" onChange={e => setSearchTerm(e.target.value)} value={searchTerm} placeholder="搜索款式名称..." className="w-64 h-10 pl-10 pr-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"/>
                        <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted"></i>
                    </div>
                    <div className="hidden lg:flex items-center space-x-3">
                        <select name="style" onChange={handleFilterChange} className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                            <option value="">风格</option><option value="休闲">休闲</option><option value="商务">商务</option><option value="甜美">甜美</option><option value="复古">复古</option>
                        </select>
                        <select name="season" onChange={handleFilterChange} className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                            <option value="">季节</option><option value="春季">春季</option><option value="夏季">夏季</option><option value="秋季">秋季</option><option value="冬季">冬季</option>
                        </select>
                        <select name="category" onChange={handleFilterChange} className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                            <option value="">主要种类</option><option value="懒人家纺">懒人家纺</option><option value="宠物服">宠物服</option><option value="童装">童装</option><option value="家居服">家居服</option><option value="帆布袋">帆布袋</option>
                        </select>
                        <select name="gender" onChange={handleFilterChange} className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                            <option value="">性别</option><option value="男">男</option><option value="女">女</option>
                        </select>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <select onChange={e => setSortBy(e.target.value)} className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                        <option value="latest">最新</option><option value="popular">最热</option><option value="name-asc">名称 A-Z</option><option value="name-desc">名称 Z-A</option>
                    </select>
                    <div className="flex items-center space-x-1 bg-accent rounded-lg p-1 border border-border">
                        <button onClick={() => setViewType('grid')} className={`p-1.5 rounded transition-all ${viewType === 'grid' ? 'bg-white shadow text-primary' : 'text-text-muted hover:text-text-primary'}`}><i className="fas fa-th"></i></button>
                        <button onClick={() => setViewType('list')} className={`p-1.5 rounded transition-all ${viewType === 'list' ? 'bg-white shadow text-primary' : 'text-text-muted hover:text-text-primary'}`}><i className="fas fa-list"></i></button>
                    </div>
                </div>
            </div>
        </div>
        <div className="p-8">
            {viewType === 'grid' ? (
                <div className="masonry-grid">
                    {displayedStyles.map((style, index) => {
                         if (displayedStyles.length === index + 1) {
                            return <div ref={lastStyleElementRef} key={style.id} className="masonry-item"><StyleCard {...style} onFavoriteToggle={toggleFavorite} onClick={() => handleCardClick(style.id)} /></div>;
                         }
                         return <div key={style.id} className="masonry-item"><StyleCard {...style} onFavoriteToggle={toggleFavorite} onClick={() => handleCardClick(style.id)} /></div>;
                    })}
                </div>
            ) : (
                <div className="space-y-6 max-w-4xl mx-auto">
                    {displayedStyles.map((style, index) => {
                        const cardContent = (
                            <div onClick={() => handleCardClick(style.id)} className="bg-white border border-border rounded-lg overflow-hidden flex flex-col sm:flex-row hover:shadow-md transition-shadow cursor-pointer">
                                <div className="w-full sm:w-48 h-48 sm:h-auto relative flex-shrink-0"><img src={style.image} alt={style.name} className="w-full h-full object-cover" /></div>
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-xl font-bold text-text-primary mb-2">{style.name}</h3>
                                            <button onClick={(e) => { e.stopPropagation(); toggleFavorite(style.id); }} className="text-text-muted hover:text-red-500"><i className={`${style.isFavorite ? 'fas text-red-500' : 'far'} fa-heart text-xl`}></i></button>
                                        </div>
                                        <p className="text-text-secondary mb-4 line-clamp-2">{style.description}</p>
                                        <div className="flex flex-wrap gap-2">{style.tags.map((tag, idx) => (<span key={idx} className="px-3 py-1 bg-accent text-text-secondary text-sm rounded-full">{tag}</span>))}</div>
                                    </div>
                                    <div className="mt-4 flex justify-end"><button className="px-4 py-2 bg-primary text-white rounded hover:bg-gray-800 transition-colors text-sm">查看详情</button></div>
                                </div>
                            </div>
                        );
                        if (displayedStyles.length === index + 1) {
                            return <div ref={lastStyleElementRef} key={style.id}>{cardContent}</div>
                        }
                        return <div key={style.id}>{cardContent}</div>
                    })}
                </div>
            )}

            {isLoading && (
              <div className="flex justify-center items-center py-8 space-x-2 text-text-muted">
                <div className="loader"></div>
                <span>加载中...</span>
              </div>
            )}
            {!hasMore && !isLoading && (
                <div className="text-center py-8 text-text-muted">没有更多内容了</div>
            )}
        </div>
      </div>
    </>
  );
};

export default Home;

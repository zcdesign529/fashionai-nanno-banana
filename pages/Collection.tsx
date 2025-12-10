import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

const mockCollections = [
    { id: 1, type: 'style', name: '简约休闲连衣裙', image: 'https://s.coze.cn/image/mZ93e6GpwvI/', tags: '休闲 · 夏季 · 连衣裙', date: '2024-01-15 14:30', itemType: '服装款式' },
    { id: 2, type: 'pattern', name: '复古花卉印花面料', image: 'https://s.coze.cn/image/8ug5SRQcCIA/', tags: '复古 · 花卉 · 面料', date: '2024-01-14 16:20', itemType: '图案面料' },
    { id: 3, type: 'model', name: '李雅雯', image: 'https://s.coze.cn/image/VfljRuHqol0/', tags: '女 · 成人 · 175cm', date: '2024-01-13 09:45', itemType: '模特' },
    { id: 4, type: 'trend', name: '2024春夏女装趋势报告', image: 'https://s.coze.cn/image/X0WMthTVi70/', tags: '春夏 · 女装 · 趋势', date: '2024-01-12 11:15', itemType: '时尚趋势' },
    { id: 5, type: 'style', name: '经典商务西装', image: 'https://s.coze.cn/image/-H_QlgmYKlI/', tags: '商务 · 四季 · 外套', date: '2024-01-11 15:30', itemType: '服装款式' },
    { id: 6, type: 'pattern', name: '现代几何图案面料', image: 'https://s.coze.cn/image/yeUa9zTiWoY/', tags: '现代 · 几何 · 面料', date: '2024-01-10 13:20', itemType: '图案面料' },
    { id: 7, type: 'model', name: '王梓涵', image: 'https://s.coze.cn/image/sPYqsinyajs/', tags: '男 · 成人 · 185cm', date: '2024-01-09 10:15', itemType: '模特' },
    { id: 8, type: 'trend', name: '2024秋冬男装趋势报告', image: 'https://s.coze.cn/image/o0ZIXfcrT38/', tags: '秋冬 · 男装 · 趋势', date: '2024-01-08 16:45', itemType: '时尚趋势' },
];

// FIX: Define prop types for CollectionCard and use React.FC to correctly handle props including the `key` prop.
interface CollectionItem {
    id: number;
    type: string;
    name: string;
    image: string;
    tags: string;
    date: string;
    itemType: string;
}

interface CollectionCardProps {
    item: CollectionItem;
    onRemove: (id: number) => void;
}

const CollectionCard: React.FC<CollectionCardProps> = ({ item, onRemove }) => {
    const detailUrl: { [key: string]: string } = {
        style: `/style/${item.id}`,
        pattern: `/materials`, // Simplified link
        model: `/materials`,   // Simplified link
        trend: `/materials`,   // Simplified link
    };

    return (
        <div className="bg-white border border-border rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full flex flex-col group">
            <Link to={detailUrl[item.type] || '#'} className="relative block">
                <img src={item.image} alt={item.name} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"/>
                <div className="absolute top-3 right-3">
                    <button 
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onRemove(item.id);
                        }}
                        className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-sm z-10"
                    >
                        <i className="fas fa-times text-text-muted hover:text-red-500"></i>
                    </button>
                </div>
                <div className="absolute bottom-3 left-3">
                    <span className="px-2 py-1 bg-black bg-opacity-70 text-white text-xs rounded">{item.itemType}</span>
                </div>
            </Link>
            <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-medium text-text-primary mb-2 line-clamp-1">{item.name}</h3>
                <p className="text-text-muted text-sm mb-2 line-clamp-1">{item.tags}</p>
                <p className="text-text-muted text-xs mt-auto">收藏于 {item.date}</p>
            </div>
        </div>
    );
};


const Collection: React.FC = () => {
    const [collections, setCollections] = useState(mockCollections);
    const [filterType, setFilterType] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('latest');
    const [view, setView] = useState<'grid'|'list'>('grid');

    const handleRemove = (id: number) => {
        if (window.confirm('确定要取消收藏这个内容吗？')) {
            setCollections(prev => prev.filter(item => item.id !== id));
        }
    };

    const filteredAndSortedCollections = useMemo(() => {
        let result = collections
            .filter(item => !filterType || item.type === filterType)
            .filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.tags.toLowerCase().includes(searchTerm.toLowerCase()));

        switch(sortOption) {
            case 'latest':
                result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                break;
            case 'oldest':
                result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
                break;
            case 'name-asc':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                 result.sort((a, b) => b.name.localeCompare(a.name));
                break;
        }
        return result;
    }, [collections, filterType, searchTerm, sortOption]);
    
    // Pagination logic (simplified for now)
    const totalItems = filteredAndSortedCollections.length;
    const itemsToShow = 8;
    const paginatedItems = filteredAndSortedCollections.slice(0, itemsToShow);


    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-white border-b border-border px-8 py-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-text-primary">我的收藏</h1>
                        <nav className="flex items-center space-x-2 mt-2">
                            <span className="text-text-muted text-sm">首页</span>
                            <i className="fas fa-chevron-right text-text-muted text-xs"></i>
                            <span className="text-text-primary text-sm">我的收藏</span>
                        </nav>
                    </div>
                    <div className="flex items-center space-x-3">
                        <span className="text-text-muted text-sm">共 {totalItems} 个收藏</span>
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="bg-white border-b border-border px-8 py-4 sticky top-16 z-40 shadow-sm">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <input type="text" placeholder="搜索收藏内容..."
                                   value={searchTerm}
                                   onChange={e => setSearchTerm(e.target.value)}
                                   className="w-64 h-10 pl-10 pr-4 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"/>
                            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted"></i>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                            <select value={filterType} onChange={e => setFilterType(e.target.value)} className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                                <option value="">全部类型</option>
                                <option value="style">服装款式</option>
                                <option value="pattern">图案面料</option>
                                <option value="model">模特</option>
                                <option value="trend">时尚趋势</option>
                            </select>
                            
                            <select value={sortOption} onChange={e => setSortOption(e.target.value)} className="h-10 px-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                                <option value="latest">最新收藏</option>
                                <option value="oldest">最早收藏</option>
                                <option value="name-asc">名称 A-Z</option>
                                <option value="name-desc">名称 Z-A</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-1 bg-accent rounded-lg p-1 border border-border">
                        <button onClick={() => setView('grid')} className={`p-1.5 rounded transition-all ${view === 'grid' ? 'bg-white shadow text-primary' : 'text-text-muted hover:text-text-primary'}`}>
                            <i className="fas fa-th"></i>
                        </button>
                        <button onClick={() => setView('list')} className={`p-1.5 rounded transition-all ${view === 'list' ? 'bg-white shadow text-primary' : 'text-text-muted hover:text-text-primary'}`}>
                            <i className="fas fa-list"></i>
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-8">
                 <div className={`grid gap-6 ${view === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' : 'grid-cols-1'}`}>
                    {paginatedItems.map(item => (
                        <CollectionCard key={item.id} item={item} onRemove={handleRemove} />
                    ))}
                 </div>
                 {paginatedItems.length === 0 && (
                    <div className="text-center py-16 text-text-muted">
                        <i className="fas fa-folder-open text-4xl mb-4"></i>
                        <p>您的收藏夹是空的</p>
                    </div>
                 )}
            </div>
            
            {/* Pagination */}
            <div className="bg-white border-t border-border px-8 py-6">
                 <div className="flex items-center justify-between">
                     <div className="text-text-muted text-sm">
                         显示第 1-{Math.min(itemsToShow, totalItems)} 项，共 {totalItems} 项结果
                     </div>
                     <div className="flex items-center space-x-2">
                         <button className="px-3 py-2 border border-border rounded-lg hover:bg-accent transition-colors disabled:opacity-50" disabled>
                             <i className="fas fa-chevron-left text-sm"></i>
                         </button>
                         <button className="px-3 py-2 bg-primary text-white rounded-lg">1</button>
                         <button className="px-3 py-2 border border-border rounded-lg hover:bg-accent transition-colors">2</button>
                         <button className="px-3 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
                             <i className="fas fa-chevron-right text-sm"></i>
                         </button>
                     </div>
                 </div>
            </div>

        </div>
    );
};

export default Collection;
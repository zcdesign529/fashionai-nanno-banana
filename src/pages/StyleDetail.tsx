import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const StyleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('S');
  const [selectedColor, setSelectedColor] = useState('white');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  // Mock data based on ID (in a real app, fetch from API)
  const product = {
    name: "简约休闲连衣裙",
    price: 299,
    originalPrice: 399,
    description: "这款简约休闲连衣裙采用优质纯棉面料制作，质地柔软舒适，透气性极佳，非常适合夏季穿着。设计上采用了经典的A字版型，能够很好地修饰身形，展现女性优雅的曲线美。",
    images: [
      "https://s.coze.cn/image/AzhxdEaV7f8/",
      "https://s.coze.cn/image/e3LAEsq_raw/",
      "https://s.coze.cn/image/zLhRXwXPPKc/",
      "https://s.coze.cn/image/4Iu1h2zcb1M/"
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'white', hex: '#ffffff', border: true },
      { name: 'blue', hex: '#3b82f6', border: false },
      { name: 'pink', hex: '#ec4899', border: false }
    ],
    details: [
      { label: "风格", value: "休闲" },
      { label: "季节", value: "夏季" },
      { label: "材质", value: "100% 纯棉" },
      { label: "适用人群", value: "18-35岁女性" }
    ]
  };

  const handleAddToCart = () => {
    alert(`已加入购物车: ${product.name} (${selectedSize}, ${selectedColor}) x ${quantity}`);
  };

  return (
    <div className="min-h-screen bg-white pb-12">
      {/* Breadcrumb & Header */}
      <div className="bg-white border-b border-border px-4 md:px-8 py-4">
        <div className="flex items-center space-x-4 max-w-7xl mx-auto w-full">
          <button onClick={() => navigate(-1)} className="flex items-center text-text-secondary hover:text-primary transition-colors">
            <i className="fas fa-arrow-left mr-2"></i> 返回
          </button>
          <div className="text-sm text-text-muted hidden md:block">
            首页 <i className="fas fa-chevron-right mx-1 text-xs"></i> 服装款式 <i className="fas fa-chevron-right mx-1 text-xs"></i> <span className="text-text-primary">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] w-full rounded-lg overflow-hidden bg-gray-100 relative group">
              <img 
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-text-secondary hover:text-primary transition-colors">
                <i className="fas fa-expand"></i>
              </button>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {product.images.map((img, index) => (
                <button 
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`w-20 h-24 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all ${activeImage === index ? 'border-primary' : 'border-transparent hover:border-gray-200'}`}
                >
                  <img src={img} alt={`Thumbnail ${index}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-primary">¥{product.price}</span>
                  <span className="text-text-muted line-through text-sm">¥{product.originalPrice}</span>
                </div>
                <span className="px-2 py-1 bg-red-50 text-red-500 text-xs font-medium rounded">限时优惠</span>
              </div>
              <p className="text-text-secondary leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Selection Area */}
            <div className="space-y-6 bg-accent/30 p-6 rounded-xl border border-border/50">
              {/* Color */}
              <div>
                <span className="block text-sm font-medium text-text-primary mb-3">颜色</span>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${selectedColor === color.name ? 'ring-2 ring-offset-2 ring-primary scale-110' : 'hover:scale-105'}`}
                      style={{ backgroundColor: color.hex, border: color.border ? '1px solid #e5e5e5' : 'none' }}
                    />
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <span className="block text-sm font-medium text-text-primary mb-3">尺码</span>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-sm rounded-lg border transition-all ${selectedSize === size ? 'border-primary bg-primary text-white' : 'border-border bg-white text-text-secondary hover:border-primary/50'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <span className="block text-sm font-medium text-text-primary mb-3">数量</span>
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 border border-border rounded flex items-center justify-center text-text-secondary hover:bg-white transition-colors"
                  >
                    <i className="fas fa-minus text-xs"></i>
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 border border-border rounded flex items-center justify-center text-text-secondary hover:bg-white transition-colors"
                  >
                    <i className="fas fa-plus text-xs"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-white py-4 rounded-xl font-medium hover:bg-gray-800 transition-all active:scale-[0.98] shadow-lg shadow-primary/20"
              >
                加入购物车
              </button>
              <button className="px-6 py-4 border border-border text-text-primary rounded-xl hover:bg-accent transition-colors">
                <i className="far fa-heart text-xl"></i>
              </button>
            </div>

            {/* Product Details Table */}
            <div className="pt-8 border-t border-border">
              <h3 className="text-lg font-bold text-text-primary mb-4">商品详情</h3>
              <div className="grid grid-cols-2 gap-4">
                {product.details.map((detail, idx) => (
                  <div key={idx} className="flex justify-between py-2 border-b border-border/50 text-sm">
                    <span className="text-text-secondary">{detail.label}</span>
                    <span className="text-text-primary font-medium">{detail.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleDetail;
import React from 'react';

interface StyleCardProps {
  id: number;
  name: string;
  image: string;
  tags: string[];
  description: string;
  isFavorite: boolean;
  onFavoriteToggle: (id: number) => void;
  onClick?: () => void;
}

const StyleCard: React.FC<StyleCardProps> = ({ id, name, image, tags, description, isFavorite, onFavoriteToggle, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white border border-border rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer h-full flex flex-col group"
    >
      <div className="relative overflow-hidden aspect-[3/4]">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle(id);
          }}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-sm z-10"
        >
          <i className={`${isFavorite ? 'fas text-red-500' : 'far text-text-muted'} fa-heart hover:text-red-500 transition-colors`}></i>
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <button className="w-full bg-white/90 text-primary text-xs font-bold py-2 rounded hover:bg-white transition-colors">
             查看详情
           </button>
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-medium text-text-primary mb-2 line-clamp-1" title={name}>{name}</h3>
        <div className="flex flex-wrap gap-1 mb-3">
          {tags.map((tag, index) => (
            <span key={index} className="px-2 py-0.5 bg-accent text-text-secondary text-xs rounded-full">{tag}</span>
          ))}
        </div>
        <p className="text-text-muted text-sm line-clamp-2 mt-auto">{description}</p>
      </div>
    </div>
  );
};

export default StyleCard;
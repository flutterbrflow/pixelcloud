import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA } from '../constants';
import { MediaItem } from '../types';

const Gallery: React.FC = () => {
    const navigate = useNavigate();

    // Group items by 'group' property
    const groupedItems = MOCK_MEDIA.reduce((acc, item) => {
        if (!acc[item.group]) {
            acc[item.group] = [];
        }
        acc[item.group].push(item);
        return acc;
    }, {} as Record<string, MediaItem[]>);

    const handleItemClick = (id: string) => {
        if(id === "8") { // Specific mock link for screen 2
            navigate(`/view/${id}`);
        }
    };

    return (
        <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
            {Object.keys(groupedItems).map((groupName, index) => {
                const isSelected = groupName === "Setembro de 2023"; // Mocking selection for demo
                const displayDate = groupName === "Hoje" ? "Seg, 24 de out" : groupName === "Ontem" ? "Dom, 23 de out" : "";

                return (
                    <div key={index} className="mb-10">
                        <div className="flex items-end gap-3 mb-5 sticky top-0 z-10 pt-2 pb-2 bg-background-light/95 backdrop-blur-sm w-full">
                            <h2 className="text-xl font-bold text-slate-900">{groupName}</h2>
                            {displayDate && <span className="text-sm font-medium text-slate-500 mb-1">{displayDate}</span>}
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                            {groupedItems[groupName].map((item) => (
                                <div 
                                    key={item.id} 
                                    onClick={() => handleItemClick(item.id)}
                                    className={`group relative ${groupName === "Setembro de 2023" && item.id === "7" ? 'aspect-video col-span-2' : 'aspect-square'} rounded-xl overflow-hidden bg-slate-200 cursor-pointer shadow-subtle hover:shadow-md transition-shadow ${isSelected && item.id === "8" ? 'border-2 border-primary' : ''}`}
                                >
                                    <img 
                                        alt={item.title} 
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                                        src={item.thumbnailUrl} 
                                    />
                                    {/* Overlays */}
                                    <div className={`absolute inset-0 ${isSelected && item.id === "8" ? 'bg-black/20' : 'bg-black/0 group-hover:bg-black/10'} transition-colors duration-300`}></div>
                                    
                                    {/* Selection Checkmark */}
                                    {isSelected && item.id === "8" && (
                                        <div className="absolute top-2 left-2">
                                            <button className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white">
                                                <span className="material-symbols-outlined text-sm">check</span>
                                            </button>
                                        </div>
                                    )}

                                    {/* Unselected Checkmark Placeholder on Hover */}
                                    {!isSelected && (
                                        <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="w-5 h-5 rounded-full border-2 border-white/70 hover:bg-primary hover:border-primary bg-white/10"></button>
                                        </div>
                                    )}

                                    {/* Favorite Button */}
                                    <div className={`absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity ${item.isFavorite || (isSelected && item.id === "8") ? 'opacity-100' : ''}`}>
                                        <button className="w-8 h-8 rounded-full bg-white/40 backdrop-blur-md flex items-center justify-center hover:bg-white text-white hover:text-red-500 transition-colors">
                                            <span className={`material-symbols-outlined text-lg ${item.isFavorite ? 'filled text-red-500' : ''}`}>favorite</span>
                                        </button>
                                    </div>

                                    {/* Video Duration */}
                                    {item.type === 'video' && (
                                        <div className="absolute bottom-2 right-2">
                                            <span className="text-[10px] font-bold text-white bg-black/40 backdrop-blur-md px-1.5 py-0.5 rounded-md flex items-center gap-1 border border-white/10">
                                                <span className="material-symbols-outlined text-[12px]">play_circle</span> {item.duration}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
            <div className="h-20"></div>
        </div>
    );
};

export default Gallery;

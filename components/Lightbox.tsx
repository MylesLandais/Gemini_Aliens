import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MessageSquare, ArrowBigUp, Share2, ArrowBigDown } from './Icons';
import { Post } from '../types';

interface LightboxProps {
  post: Post;
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ post, initialIndex, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, onClose]);

  if (!isOpen) return null;

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? post.images.length - 1 : prev - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === post.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col md:flex-row bg-black/95 backdrop-blur-xl animate-in fade-in duration-200">
      
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-4 left-4 z-50 p-2 bg-black/50 text-white rounded-full hover:bg-white/20 transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Main Image Area */}
      <div className="relative flex-1 flex items-center justify-center h-[60vh] md:h-full p-4 md:p-12">
        <div className="relative w-full h-full flex items-center justify-center">
            {post.images.length > 1 && (
                <>
                <button 
                    onClick={handlePrev}
                    className="absolute left-0 md:left-4 z-10 p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                    <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
                </button>
                <button 
                    onClick={handleNext}
                    className="absolute right-0 md:right-4 z-10 p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                    <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
                </button>
                </>
            )}
            
            <img 
                src={post.images[currentIndex].url} 
                alt={post.images[currentIndex].caption || `Image ${currentIndex + 1}`}
                className="max-h-full max-w-full object-contain shadow-2xl rounded-sm"
            />
            
            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 px-3 py-1 rounded-full text-white text-sm backdrop-blur-md">
                {currentIndex + 1} / {post.images.length}
            </div>
        </div>
      </div>

      {/* Side Panel (Context) */}
      <div className="w-full md:w-96 bg-slate-900 border-l border-slate-800 text-slate-200 flex flex-col h-[40vh] md:h-full">
        <div className="p-6 border-b border-slate-800">
            <div className="flex items-center gap-2 mb-3">
                <img src={post.subredditIcon} alt="icon" className="w-6 h-6 rounded-full" />
                <span className="font-bold text-sm">r/{post.subreddit}</span>
                <span className="text-slate-500 text-xs">• Posted by u/{post.user.username}</span>
            </div>
            <h2 className="text-lg font-bold leading-snug mb-2">{post.title}</h2>
            <div className="flex gap-2">
                <span className="bg-brand-500/20 text-brand-400 text-xs px-2 py-1 rounded-md font-medium border border-brand-500/30">
                    {post.flair}
                </span>
            </div>
        </div>

        {/* Mini Action Bar */}
        <div className="p-4 flex items-center justify-between border-b border-slate-800">
             <div className="flex items-center bg-slate-800 rounded-full overflow-hidden">
                <button className="p-2 hover:bg-slate-700 hover:text-orange-500 transition-colors">
                  <ArrowBigUp className="w-6 h-6" />
                </button>
                <span className="font-bold text-sm min-w-[30px] text-center">{post.upvotes}</span>
                <button className="p-2 hover:bg-slate-700 hover:text-purple-500 transition-colors">
                  <ArrowBigDown className="w-6 h-6" />
                </button>
             </div>
             <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <MessageSquare className="w-5 h-5" />
                <span className="text-sm">{post.commentCount}</span>
             </button>
             <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="text-sm">Share</span>
             </button>
        </div>

        {/* Scrollable Caption/Comments Preview in Lightbox */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="text-sm text-slate-300 leading-relaxed">
                {post.description}
            </div>
            
            <div className="pt-4 border-t border-slate-800">
                <h3 className="text-xs font-bold text-slate-500 uppercase mb-4">Top Comments</h3>
                {/* Mock comments preview */}
                <div className="space-y-4">
                     <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex-shrink-0" />
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold">fit_check_pro</span>
                                <span className="text-[10px] text-slate-500">2h ago</span>
                            </div>
                            <p className="text-sm text-slate-300 mt-1">
                                That color combo is absolutely stunning! Where did you get the matching socks?
                            </p>
                        </div>
                     </div>
                     <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 flex-shrink-0" />
                        <div>
                             <div className="flex items-center gap-2">
                                <span className="text-xs font-bold">run_forever</span>
                                <span className="text-[10px] text-slate-500">5h ago</span>
                            </div>
                            <p className="text-sm text-slate-300 mt-1">
                                Need this fit for my next marathon training block.
                            </p>
                        </div>
                     </div>
                </div>
            </div>
        </div>
        
        <div className="p-4 border-t border-slate-800 bg-slate-900">
            <button 
                onClick={onClose}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
                View Full Thread
            </button>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
import React, { useState, useEffect } from 'react';
import CommentItem from './components/Comments';
import { 
  ArrowBigUp, 
  ArrowBigDown, 
  MessageSquare, 
  Share2, 
  Bookmark, 
  MoreHorizontal,
  User,
  Search,
  Bell,
  Menu,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from './components/Icons';
import { Post, Comment } from './types';

// Mock Data
const MOCK_POST: Post = {
  id: '1',
  subreddit: 'lululemon',
  subredditIcon: 'https://styles.redditmedia.com/t5_2x0u2/styles/communityIcon_7w84j2p6a3c61.png',
  title: 'First Fit of 2026: Scuba Oversized Half-Zip in Electric Lemon & Align Leggings 25"',
  user: {
    id: 'u1',
    username: 'yogalover99',
    avatar: 'https://i.pravatar.cc/150?u=yogalover99',
    flair: 'Align Collector'
  },
  timestamp: '5h',
  upvotes: 2450,
  upvoteRatio: 0.98,
  commentCount: 142,
  flair: 'OOTD',
  description: "Happy New Year everyone! 🎉 Started 2026 with a bright pop of color. I was hesitant about the Electric Lemon at first, but it pairs so surprisingly well with the darker graphite grey aligns. The lighting in my studio was perfect today so I had to snap a few pics. Let me know what you think of this combo!",
  images: [
    { id: 'img1', url: 'https://picsum.photos/1200/1600?random=1', caption: 'Front view' },
    { id: 'img2', url: 'https://picsum.photos/1200/1600?random=2', caption: 'Side profile' },
    { id: 'img3', url: 'https://picsum.photos/1200/1600?random=3', caption: 'Texture detail' },
    { id: 'img4', url: 'https://picsum.photos/1200/1600?random=4', caption: 'Mirror selfie' },
  ]
};

const MOCK_COMMENTS: Comment[] = [
  {
    id: 'c1',
    user: { id: 'u2', username: 'lulu_addict', avatar: 'https://i.pravatar.cc/150?u=lulu', flair: 'Educator' },
    content: "The Electric Lemon is honestly such an underrated color! It looks way better in natural lighting than on the website. Great choice on the pairing!",
    upvotes: 542,
    timestamp: '4h',
    replies: [
        {
            id: 'c1-1',
            user: { id: 'u1', username: 'yogalover99', avatar: 'https://i.pravatar.cc/150?u=yogalover99', flair: 'Align Collector' },
            content: "Right? I almost didn't buy it but saw someone else post it here last week and was converted instantly.",
            upvotes: 210,
            timestamp: '3h',
            isOp: true
        }
    ]
  },
  {
    id: 'c2',
    user: { id: 'u3', username: 'gymrat_mike', avatar: 'https://i.pravatar.cc/150?u=mike' },
    content: "Are those the new Align pockets or the classic ones? I can't tell from the angle.",
    upvotes: 125,
    timestamp: '2h',
    replies: [
        {
            id: 'c2-1',
            user: { id: 'u4', username: 'active_annie', avatar: 'https://i.pravatar.cc/150?u=annie' },
            content: "Looks like the classic ones to me, no side seam visible in the second pic.",
            upvotes: 45,
            timestamp: '1h',
            replies: [
                 {
                    id: 'c2-1-1',
                    user: { id: 'u1', username: 'yogalover99', avatar: 'https://i.pravatar.cc/150?u=yogalover99', flair: 'Align Collector' },
                    content: "Correct! These are the classics. I find them slightly softer than the pockets version.",
                    upvotes: 89,
                    timestamp: '45m',
                    isOp: true
                }
            ]
        }
    ]
  },
  {
    id: 'c3',
    user: { id: 'u5', username: 'color_theory_fan', avatar: 'https://i.pravatar.cc/150?u=color' },
    content: "Waiting for this to hit WMTM (We Made Too Much) but seeing this makes me want to pay full price 😭",
    upvotes: 330,
    timestamp: '4h'
  },
  {
    id: 'c4',
    user: { id: 'u6', username: 'fashion_forward', avatar: 'https://i.pravatar.cc/150?u=fashion' },
    content: "Love the background in the first shot too!",
    upvotes: 22,
    timestamp: '5h'
  }
];

function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Scroll spy or manual carousel controls could go here. 
  // For this design, we will use a vertical scroll list for media.

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-black text-zinc-100 overflow-hidden font-sans selection:bg-brand-500/30">
      
      {/* LEFT PANEL: IMMERSIVE MEDIA */}
      <div className="flex-1 h-[50vh] lg:h-full bg-black relative flex flex-col">
        
        {/* Floating Header (Mobile/Tablet only usually, but good for context) */}
        <div className="absolute top-0 left-0 w-full p-4 z-20 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center lg:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
               <ChevronLeft className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg">Thread</span>
          </div>
          <div className="flex gap-4">
             <MoreHorizontal />
          </div>
        </div>

        {/* Media Container - Vertical Scroll for "Doomscroll" feel */}
        <div className="flex-1 overflow-y-auto no-scrollbar snap-y snap-mandatory bg-[#050505]">
           {MOCK_POST.images.map((img, idx) => (
             <div key={img.id} className="w-full h-full min-h-[50vh] lg:min-h-full flex items-center justify-center bg-zinc-900/20 snap-center relative group">
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="max-w-full max-h-full object-contain shadow-2xl"
                />
                
                {/* Image Index Indicator */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                   {idx + 1} / {MOCK_POST.images.length}
                </div>
                
                {/* Expand Button */}
                <button className="absolute bottom-4 right-4 p-2 bg-black/60 backdrop-blur-md rounded-full text-white/80 hover:bg-brand-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                    <Maximize2 className="w-5 h-5" />
                </button>
             </div>
           ))}
        </div>

        {/* Desktop Navigation Overlay (Top Left) */}
        <div className="hidden lg:flex absolute top-6 left-6 gap-4 z-30">
             <button className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-brand-500 hover:border-brand-500 transition-all group">
                <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
             </button>
             <div className="h-10 px-4 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 flex items-center gap-2 text-zinc-400 hover:text-white hover:border-white/30 transition-all cursor-pointer">
                <Search className="w-4 h-4" />
                <span className="text-sm font-medium">Search r/lululemon</span>
             </div>
        </div>
      </div>


      {/* RIGHT PANEL: INTERACTION HUB */}
      <div className="w-full lg:w-[420px] xl:w-[480px] h-[50vh] lg:h-full bg-dark-900/95 backdrop-blur-md border-l border-white/5 flex flex-col shadow-2xl z-10">
        
        {/* 1. Header Area (Fixed) */}
        <div className="p-5 border-b border-white/5 bg-dark-900/50 backdrop-blur-sm z-20">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <img src={MOCK_POST.subredditIcon} className="w-10 h-10 rounded-full border border-zinc-700" />
                    <div>
                        <h2 className="font-bold text-sm text-zinc-100 flex items-center gap-1">
                            r/{MOCK_POST.subreddit} 
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 ml-1 animate-pulse"></span>
                        </h2>
                        <p className="text-xs text-zinc-500">Posted by u/{MOCK_POST.user.username}</p>
                    </div>
                </div>
                <button className="px-4 py-1.5 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-full transition-all shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                    Join
                </button>
            </div>
            
            <h1 className="text-lg font-bold text-zinc-100 leading-snug mb-2">
                {MOCK_POST.title}
            </h1>
            <div className="flex flex-wrap gap-2 mb-3">
                 <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-zinc-400 border border-zinc-700 uppercase tracking-wide">
                    {MOCK_POST.flair}
                 </span>
            </div>
            
            {/* Action Bar */}
            <div className="flex items-center justify-between mt-4">
                 <div className="flex items-center bg-zinc-800/50 rounded-lg p-1 border border-white/5">
                    <button className="p-2 hover:bg-zinc-700 rounded-md text-orange-500 transition-colors">
                        <ArrowBigUp className="w-6 h-6 fill-current" />
                    </button>
                    <span className="text-sm font-bold text-zinc-200 min-w-[3ch] text-center">{MOCK_POST.upvotes}</span>
                    <button className="p-2 hover:bg-zinc-700 rounded-md text-zinc-500 hover:text-purple-500 transition-colors">
                        <ArrowBigDown className="w-6 h-6" />
                    </button>
                 </div>
                 
                 <div className="flex gap-2">
                    <button className="p-2.5 bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 rounded-lg border border-white/5 transition-colors">
                        <Share2 className="w-5 h-5" />
                    </button>
                    <button className="p-2.5 bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 rounded-lg border border-white/5 transition-colors">
                        <Bookmark className="w-5 h-5" />
                    </button>
                     <button className="p-2.5 bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 rounded-lg border border-white/5 transition-colors">
                        <Bell className="w-5 h-5" />
                    </button>
                 </div>
            </div>
        </div>

        {/* 2. Scrollable Discussion Area */}
        <div className="flex-1 overflow-y-auto p-5 scroll-smooth custom-scrollbar">
            {/* Description Text */}
            <div className="bg-zinc-800/30 p-4 rounded-xl border border-white/5 mb-6">
                <p className="text-sm text-zinc-300 leading-relaxed">
                    {MOCK_POST.description}
                </p>
            </div>

            {/* Filter/Sort */}
            <div className="flex items-center justify-between mb-4 sticky top-0 bg-dark-900/95 backdrop-blur py-2 z-10">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                    {MOCK_POST.commentCount} Comments
                </span>
                <select className="bg-transparent text-xs font-bold text-zinc-400 cursor-pointer outline-none hover:text-brand-500 transition-colors">
                    <option>Sort by: Best</option>
                    <option>Sort by: New</option>
                    <option>Sort by: Controversial</option>
                </select>
            </div>

            {/* Comments */}
            <div className="space-y-2 pb-20">
                {MOCK_COMMENTS.map(comment => (
                    <CommentItem key={comment.id} comment={comment} />
                ))}
            </div>
        </div>

        {/* 3. Input Area (Fixed Bottom) */}
        <div className="p-4 bg-dark-900 border-t border-white/10">
            <div className="relative">
                <div className="absolute left-3 top-3 w-6 h-6 rounded-full bg-gradient-to-tr from-brand-500 to-purple-600 flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                </div>
                <textarea 
                    placeholder="Add a comment..." 
                    className="w-full bg-zinc-800/50 text-zinc-200 text-sm rounded-xl pl-12 pr-12 py-3 min-h-[50px] max-h-[120px] border border-transparent focus:border-brand-500/50 focus:bg-zinc-800 focus:ring-0 outline-none resize-none transition-all placeholder:text-zinc-600"
                />
                <button className="absolute right-2 top-2 p-1.5 bg-brand-600 text-white rounded-lg hover:bg-brand-500 transition-colors shadow-lg shadow-brand-500/20">
                    <MessageSquare className="w-4 h-4" />
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}

export default App;
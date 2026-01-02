import React, { useState } from 'react';
import { ArrowBigUp, ArrowBigDown, MessageSquare, MoreHorizontal, Share2 } from './Icons';
import { Comment } from '../types';

interface CommentProps {
  comment: Comment;
  depth?: number;
}

const CommentItem: React.FC<CommentProps> = ({ comment, depth = 0 }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [voteCount, setVoteCount] = useState(comment.upvotes);
  const [voteState, setVoteState] = useState<'up' | 'down' | null>(null);

  const handleUpvote = () => {
    if (voteState === 'up') {
      setVoteState(null);
      setVoteCount(comment.upvotes);
    } else {
      setVoteState('up');
      setVoteCount(comment.upvotes + 1);
    }
  };

  const handleDownvote = () => {
    if (voteState === 'down') {
      setVoteState(null);
      setVoteCount(comment.upvotes);
    } else {
      setVoteState('down');
      setVoteCount(comment.upvotes - 1);
    }
  };

  // Chat bubble style for comments
  return (
    <div className={`mt-3 ${depth > 0 ? 'ml-3 pl-3 border-l border-zinc-800' : ''}`}>
      <div className="flex gap-3 group animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="flex flex-col items-center gap-1 pt-1">
            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-zinc-800 ring-2 ring-transparent group-hover:ring-brand-500 transition-all">
                <img src={comment.user.avatar} alt={comment.user.username} className="w-full h-full object-cover" />
            </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-bold text-sm text-zinc-200 hover:text-brand-glow cursor-pointer transition-colors">
                {comment.user.username}
            </span>
            {comment.isOp && (
                <span className="text-[10px] font-bold bg-brand-500/20 text-brand-400 px-1.5 py-0.5 rounded text-xs">
                    OP
                </span>
            )}
            {comment.user.flair && (
                 <span className="text-[10px] bg-zinc-800 text-zinc-400 border border-zinc-700 px-1.5 py-0.5 rounded text-xs">
                    {comment.user.flair}
                </span>
            )}
            <span className="text-xs text-zinc-500">• {comment.timestamp}</span>
            <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="text-xs text-zinc-600 hover:text-zinc-400 ml-auto md:ml-2"
            >
                {isCollapsed ? '[+]' : '[-]'}
            </button>
          </div>

          {!isCollapsed && (
            <>
              <div className="text-sm text-zinc-300 leading-relaxed mb-2 break-words">
                {comment.content}
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 bg-zinc-900/50 rounded-lg px-1">
                    <button 
                        onClick={handleUpvote}
                        className={`p-1.5 rounded-md hover:bg-zinc-800 transition-colors ${voteState === 'up' ? 'text-orange-500' : 'text-zinc-500'}`}
                    >
                        <ArrowBigUp className={`w-5 h-5 ${voteState === 'up' && 'fill-current'}`} />
                    </button>
                    <span className={`text-xs font-bold min-w-[1.5ch] text-center ${voteState === 'up' ? 'text-orange-500' : voteState === 'down' ? 'text-purple-500' : 'text-zinc-500'}`}>
                        {voteCount}
                    </span>
                    <button 
                        onClick={handleDownvote}
                        className={`p-1.5 rounded-md hover:bg-zinc-800 transition-colors ${voteState === 'down' ? 'text-purple-500' : 'text-zinc-500'}`}
                    >
                        <ArrowBigDown className={`w-5 h-5 ${voteState === 'down' && 'fill-current'}`} />
                    </button>
                </div>

                <button className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-300 transition-colors group/reply">
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-xs font-medium">Reply</span>
                </button>
                
                <button className="text-zinc-600 hover:text-zinc-400">
                    <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              {comment.replies && comment.replies.length > 0 && (
                <div className="mt-2">
                  {comment.replies.map((reply) => (
                    <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommentItem;
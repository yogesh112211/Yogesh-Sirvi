import React, { useState } from 'react';
import { Comment, SecurityLevel } from '../types';
import { logger } from '../services/loggerService';

interface ContentModuleProps {
  securityLevel: SecurityLevel;
}

const ContentModule: React.FC<ContentModuleProps> = ({ securityLevel }) => {
  const [comments, setComments] = useState<Comment[]>([
    { id: '1', author: 'Administrator', text: 'Welcome to the feedback portal. Please be polite.', date: '2024-05-19' },
    { id: '2', author: 'GuestUser', text: 'Love the new Nexus UI!', date: '2024-05-20' },
  ]);
  const [newComment, setNewComment] = useState('');
  const [author, setAuthor] = useState('Anonymous');

  const addComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Math.random().toString(36).slice(2, 11),
      author: author.trim() || 'Anonymous',
      text: newComment,
      date: new Date().toISOString().split('T')[0],
    };

    if (/<script|onload\s*=|onerror\s*=/i.test(newComment)) {
      logger.addLog('XSS test input', 'ATTACK', 'Potential HTML/script event handler entered in feedback form', 'Browser');
    }

    setComments(currentComments => [...currentComments, comment]);
    setNewComment('');
  };

  const renderCommentText = (text: string) => {
    if (securityLevel === SecurityLevel.LOW) {
      // Intentionally unsafe training example. Only use harmless input locally.
      return <div dangerouslySetInnerHTML={{ __html: text }} />;
    }
    return <div>{text}</div>;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Nexus Feedback Portal</h2>
        <p className="text-gray-400 mb-6">
          A small browser-side example showing the difference between inserting HTML and rendering text.
        </p>

        <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-4 mb-6 text-sm text-yellow-100">
          LOW mode renders entered text as HTML. Keep this app on your own computer and use harmless examples such as <code>&lt;b&gt;Hello&lt;/b&gt;</code>. Do not paste untrusted payloads.
        </div>

        <div className="space-y-6">
          <div className="flex flex-col gap-4 bg-gray-900 p-6 rounded-lg border border-gray-700">
            <div>
              <label htmlFor="feedback-author" className="block text-xs font-bold text-gray-500 uppercase mb-1">Author name</label>
              <input
                id="feedback-author"
                type="text"
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-sm focus:border-cyan-500 outline-none"
              />
            </div>
            <div>
              <label htmlFor="feedback-text" className="block text-xs font-bold text-gray-500 uppercase mb-1">Your feedback</label>
              <textarea
                id="feedback-text"
                value={newComment}
                onChange={(event) => setNewComment(event.target.value)}
                placeholder="Write a comment. Try harmless HTML like <b>Hello</b>."
                className="w-full bg-gray-800 border border-gray-700 rounded p-4 text-sm focus:border-cyan-500 outline-none h-32"
              />
            </div>
            <button
              type="button"
              onClick={addComment}
              disabled={!newComment.trim()}
              className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-2 rounded font-bold transition-colors ml-auto"
            >
              Post comment
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <i className="fas fa-comments text-cyan-500"></i>
              Recent feedback ({comments.length})
            </h3>
            {comments.map(comment => (
              <div key={comment.id} className="bg-gray-800 p-4 rounded border border-gray-700/50">
                <div className="flex justify-between items-center mb-2 gap-4">
                  <span className="font-bold text-cyan-400">{comment.author}</span>
                  <span className="text-xs text-gray-500">{comment.date}</span>
                </div>
                <div className="text-gray-300 text-sm leading-relaxed">
                  {renderCommentText(comment.text)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl">
        <h4 className="font-bold text-cyan-400 mb-2">What to compare</h4>
        <ol className="list-decimal list-inside text-sm text-gray-300 space-y-2">
          <li>Keep LOW selected and post <code>&lt;b&gt;Hello&lt;/b&gt;</code>. It appears bold.</li>
          <li>Switch to HIGH and post the same text. It appears as literal text.</li>
          <li>MEDIUM currently follows the same safe rendering path as HIGH.</li>
        </ol>
      </div>
    </div>
  );
};

export default ContentModule;

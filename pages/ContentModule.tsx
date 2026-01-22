
import React, { useState, useEffect } from 'react';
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
      id: Math.random().toString(36).substr(2, 9),
      author,
      text: newComment,
      date: new Date().toISOString().split('T')[0]
    };

    // Detect if XSS payload exists for logging
    if (newComment.includes('<script>') || newComment.includes('onload=') || newComment.includes('onerror=')) {
        logger.addLog('XSS Attempt', 'ATTACK', `Payload: ${newComment}`, 'Client');
    }

    setComments([...comments, comment]);
    setNewComment('');
  };

  const renderCommentText = (text: string) => {
    if (securityLevel === SecurityLevel.LOW) {
      // DANGEROUS: Rendering raw HTML allows XSS
      return <div dangerouslySetInnerHTML={{ __html: text }} />;
    }
    // SECURE: React escapes string by default
    return <div>{text}</div>;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Nexus Feedback Portal</h2>
        <p className="text-gray-400 mb-6 italic">A place for users to share their thoughts. (Stored XSS Lab)</p>

        <div className="space-y-6">
          <div className="flex flex-col gap-4 bg-gray-900 p-6 rounded-lg border border-gray-700">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Author Name</label>
                <input 
                  type="text" 
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-sm focus:border-cyan-500 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Your Feedback</label>
              <textarea 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts... (Try <script>alert('XSS')</script> in LOW mode)"
                className="w-full bg-gray-800 border border-gray-700 rounded p-4 text-sm focus:border-cyan-500 outline-none h-32"
              />
            </div>
            <button 
              onClick={addComment}
              className="bg-cyan-600 hover:bg-cyan-500 px-6 py-2 rounded font-bold transition-colors ml-auto"
            >
              Post Comment
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <i className="fas fa-comments text-cyan-500"></i>
              Recent Feedback ({comments.length})
            </h3>
            {comments.map(c => (
              <div key={c.id} className="bg-gray-800 p-4 rounded border border-gray-700/50 hover:bg-gray-700/30 transition-all">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-cyan-400">{c.author}</span>
                  <span className="text-[10px] text-gray-500">{c.date}</span>
                </div>
                <div className="text-gray-300 text-sm leading-relaxed">
                  {renderCommentText(c.text)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-red-900/10 border border-red-800 p-6 rounded-xl">
        <h4 className="text-red-500 font-bold mb-2">XSS Lab Objectives</h4>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
          <li>Set Security Level to <b>LOW</b>.</li>
          <li>Enter payload: <code>{`<script>alert('Nexus Vulnerable!')</script>`}</code></li>
          <li>Observe how the script executes because the content is rendered as raw HTML.</li>
          <li>Now set Security Level to <b>HIGH</b> and notice how the payload is rendered as plain text.</li>
        </ul>
      </div>
    </div>
  );
};

export default ContentModule;

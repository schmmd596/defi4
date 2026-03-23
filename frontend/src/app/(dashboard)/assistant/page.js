'use client';

import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import api from '@/lib/api';
import Spinner from '@/components/ui/Spinner';
import { SUBJECTS } from '@/lib/constants';
import Swal from 'sweetalert2';
import {
  FaPaperPlane, FaRobot, FaUser, FaTrash, FaLightbulb,
  FaPlus, FaComments, FaEllipsisV, FaPen, FaTimes, FaChevronLeft
} from 'react-icons/fa';

const suggestedQuestions = [
  'Explique-moi les suites arithmetiques',
  'Comment resoudre un circuit RLC ?',
  "Qu'est-ce que la mitose ?",
  'Comment calculer une integrale ?',
  "Qu'est-ce que la loi d'Ohm ?",
  'Explique la photosynthese',
];

export default function AssistantPage() {
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [subject, setSubject] = useState('maths');
  const [loading, setLoading] = useState(false);
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load conversations list
  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      const { data } = await api.get('/chat/conversations');
      setConversations(Array.isArray(data) ? data : []);
    } catch {
      setConversations([]);
    } finally {
      setLoadingConversations(false);
    }
  };

  // Load a conversation
  const loadConversation = async (id) => {
    try {
      const { data } = await api.get(`/chat/conversations/${id}`);
      setActiveConversationId(id);
      setMessages(
        (data.messages || []).map((m) => ({
          role: m.role === 'model' ? 'assistant' : m.role,
          content: m.content,
        }))
      );
      if (data.subject) setSubject(data.subject);
      setSidebarOpen(false);
    } catch {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: 'Erreur lors du chargement.', showConfirmButton: false, timer: 3000 });
    }
  };

  // New conversation
  const startNewConversation = () => {
    setActiveConversationId(null);
    setMessages([]);
    setInput('');
    setSidebarOpen(false);
    inputRef.current?.focus();
  };

  const sendMessage = async (text) => {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    const userMessage = { role: 'user', content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const payload = {
        message: messageText,
        subject,
      };
      if (activeConversationId) {
        payload.conversationId = activeConversationId;
      }

      const { data } = await api.post('/chat/message', payload);

      const assistantMessage = {
        role: 'assistant',
        content: data.response || data.message || 'Desole, je n\'ai pas pu generer de reponse.',
      };
      setMessages((prev) => [...prev, assistantMessage]);

      // Update active conversation ID (for new conversations)
      if (data.conversationId) {
        setActiveConversationId(data.conversationId);
      }

      // Refresh sidebar
      fetchConversations();
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Desole, une erreur est survenue. Reessaie plus tard.' },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const deleteConversation = async (id) => {
    const result = await Swal.fire({
      title: 'Supprimer cette conversation ?',
      text: 'Cette action est irreversible.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#059669',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Supprimer',
      cancelButtonText: 'Annuler',
    });
    if (!result.isConfirmed) return;

    try {
      await api.delete(`/chat/conversations/${id}`);
      if (activeConversationId === id) {
        setActiveConversationId(null);
        setMessages([]);
      }
      fetchConversations();
      setMenuOpenId(null);
    } catch {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: 'Erreur lors de la suppression.', showConfirmButton: false, timer: 3000 });
    }
  };

  const renameConversation = async (id) => {
    if (!renameValue.trim()) return;
    try {
      await api.put(`/chat/conversations/${id}`, { title: renameValue.trim() });
      setRenamingId(null);
      setRenameValue('');
      fetchConversations();
    } catch {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: 'Erreur lors du renommage.', showConfirmButton: false, timer: 3000 });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now - d;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "A l'instant";
    if (diffMins < 60) return `Il y a ${diffMins}m`;
    if (diffHrs < 24) return `Il y a ${diffHrs}h`;
    if (diffDays < 7) return `Il y a ${diffDays}j`;
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  if (loadingConversations) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-7rem)] flex overflow-hidden rounded-2xl border border-gray-100 shadow-sm bg-white">
      {/* Sidebar - Conversation list */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-300 bg-gray-50 border-r border-gray-100 flex flex-col overflow-hidden shrink-0`}>
        <div className="p-3 border-b border-gray-100">
          <button
            onClick={startNewConversation}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all shadow-sm"
          >
            <FaPlus className="text-xs" />
            Nouvelle conversation
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.length === 0 ? (
            <div className="text-center py-8">
              <FaComments className="text-2xl text-gray-300 mx-auto mb-2" />
              <p className="text-xs text-gray-400">Aucune conversation</p>
            </div>
          ) : (
            conversations.map((conv) => (
              <div
                key={conv._id}
                className={`group relative rounded-xl transition-all duration-200 ${
                  activeConversationId === conv._id
                    ? 'bg-emerald-50 border border-emerald-200'
                    : 'hover:bg-gray-100 border border-transparent'
                }`}
              >
                {renamingId === conv._id ? (
                  <div className="p-2.5 flex items-center gap-2">
                    <input
                      type="text"
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') renameConversation(conv._id);
                        if (e.key === 'Escape') { setRenamingId(null); setRenameValue(''); }
                      }}
                      className="flex-1 text-xs px-2 py-1 border border-emerald-300 rounded-lg focus:ring-1 focus:ring-emerald-500 outline-none"
                      autoFocus
                    />
                    <button
                      onClick={() => renameConversation(conv._id)}
                      className="text-emerald-600 hover:text-emerald-700 text-xs"
                    >
                      OK
                    </button>
                    <button
                      onClick={() => { setRenamingId(null); setRenameValue(''); }}
                      className="text-gray-400 hover:text-gray-600 text-xs"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => loadConversation(conv._id)}
                    className="w-full text-left p-2.5 pr-8"
                  >
                    <p className="text-xs font-medium text-gray-800 truncate">
                      {conv.title}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {formatDate(conv.updatedAt)} · {conv.messageCount} msg
                    </p>
                  </button>
                )}

                {renamingId !== conv._id && (
                  <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuOpenId(menuOpenId === conv._id ? null : conv._id);
                      }}
                      className="p-1.5 text-gray-300 hover:text-gray-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <FaEllipsisV className="text-[10px]" />
                    </button>

                    {menuOpenId === conv._id && (
                      <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-20 w-36">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setRenamingId(conv._id);
                            setRenameValue(conv.title);
                            setMenuOpenId(null);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                        >
                          <FaPen className="text-[10px]" /> Renommer
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteConversation(conv._id);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50"
                        >
                          <FaTrash className="text-[10px]" /> Supprimer
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all"
              title={sidebarOpen ? 'Masquer les conversations' : 'Afficher les conversations'}
            >
              {sidebarOpen ? <FaChevronLeft className="text-xs" /> : <FaComments className="text-sm" />}
            </button>
            <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
              <FaRobot className="text-white text-sm" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">Assistant IA</h1>
              <p className="text-[10px] text-white/70">
                {activeConversationId
                  ? conversations.find((c) => c._id === activeConversationId)?.title || 'Conversation'
                  : 'Nouvelle conversation'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-3 py-1.5 border border-white/20 bg-white/15 backdrop-blur-sm rounded-xl text-xs text-white focus:ring-2 focus:ring-white/30 focus:border-transparent outline-none"
            >
              {Object.entries(SUBJECTS).map(([key, s]) => (
                <option key={key} value={key} className="text-gray-900">{s.name}</option>
              ))}
            </select>
            <button
              onClick={startNewConversation}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
              title="Nouvelle conversation"
            >
              <FaPlus className="text-xs" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center mb-5 animate-float">
                <FaRobot className="text-2xl text-emerald-500" />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                Comment puis-je t&apos;aider ?
              </h3>
              <p className="text-xs text-gray-500 mb-6 max-w-md">
                Pose-moi une question sur tes cours de maths, physique ou sciences naturelles.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-lg">
                {suggestedQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(q)}
                    className="flex items-start gap-2.5 text-left p-3 rounded-xl border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all duration-300 text-xs text-gray-600 hover:text-gray-800 group"
                  >
                    <FaLightbulb className="text-amber-400 mt-0.5 shrink-0 text-xs group-hover:text-amber-500" />
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2.5 animate-fade-in ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center shrink-0 mt-1">
                    <FaRobot className="text-emerald-600 text-[10px]" />
                  </div>
                )}
                <div
                  className={
                    msg.role === 'user'
                      ? 'chat-bubble-user'
                      : 'chat-bubble-assistant markdown-content'
                  }
                >
                  {msg.role === 'assistant' ? (
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  ) : (
                    <span className="text-sm">{msg.content}</span>
                  )}
                </div>
                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shrink-0 mt-1">
                    <FaUser className="text-white text-[10px]" />
                  </div>
                )}
              </div>
            ))
          )}

          {loading && (
            <div className="flex gap-2.5 justify-start animate-fade-in">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center shrink-0 mt-1">
                <FaRobot className="text-emerald-600 text-[10px]" />
              </div>
              <div className="chat-bubble-assistant">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse-dot" />
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse-dot" style={{ animationDelay: '0.2s' }} />
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse-dot" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3.5 border-t border-gray-100 bg-gray-50/50 shrink-0">
          <div className="flex items-end gap-2.5">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 outline-none resize-none text-sm text-gray-900 max-h-32 bg-white transition-all duration-300"
              rows={1}
              placeholder="Pose ta question..."
              disabled={loading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="p-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shrink-0 shadow-md hover:shadow-lg"
            >
              <FaPaperPlane className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

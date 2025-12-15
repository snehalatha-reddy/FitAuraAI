import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, LogOut, ArrowLeft, Loader2, Salad, Dumbbell, Moon, Activity, Brain, Heart, Zap, Sparkles, Settings } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import ProfileModal from './ProfileModal';
import logoImg from '../assets/fitaura_logo.png';
import { API_BASE_URL } from '../api/client';
import './ChatInterface.css';
import ParticleBackground from './ParticleBackground';

const QUICK_SUGGESTIONS = [
    { text: "Headache", icon: <Activity size={16} /> },
    { text: "I feel tired", icon: <Zap size={16} /> },
    { text: "Weight loss tips", icon: <Heart size={16} /> },
    { text: "Improve lifestyle", icon: <Sparkles size={16} /> },
];

const ChatInterface = () => {
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loadingText, setLoadingText] = useState('Consulting agents...');
    const messagesEndRef = useRef(null);
    const [showWelcome, setShowWelcome] = useState(true);

    // User Menu State
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id || 1;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleSendMessage = async (text) => {
        if (!text.trim()) return;

        setShowWelcome(false);

        const newUserMessage = {
            id: Date.now(),
            text: text,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, newUserMessage]);
        setInputValue('');
        setIsLoading(true);
        setLoadingText('Consulting agents...');

        try {
            const response = await fetch(`${API_BASE_URL}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_id: userId,
                    message: text,
                }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';
            let currentAiMessageId = null;

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');

                buffer = lines.pop() || '';

                for (const line of lines) {
                    if (!line.trim()) continue;

                    try {
                        const data = JSON.parse(line);

                        if (data.type === 'status') {
                            setLoadingText(`Consulting ${data.agent}...`);
                        } else if (data.type === 'token') {
                            if (!currentAiMessageId) {
                                currentAiMessageId = Date.now() + 1;
                                setIsLoading(false);
                                setMessages((prev) => [
                                    ...prev,
                                    {
                                        id: currentAiMessageId,
                                        text: data.content,
                                        sender: 'ai',
                                        timestamp: new Date(),
                                    },
                                ]);
                            } else {
                                setMessages((prev) =>
                                    prev.map(msg =>
                                        msg.id === currentAiMessageId
                                            ? { ...msg, text: msg.text + data.content }
                                            : msg
                                    )
                                );
                            }
                        }
                    } catch (e) {
                        console.error('Error parsing JSON chunk', e);
                    }
                }
            }
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage = {
                id: Date.now() + 1,
                text: "I'm sorry, I'm having trouble connecting to the server. Please try again later.",
                sender: 'ai',
                timestamp: new Date(),
                isError: true,
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
            setLoadingText('Consulting agents...');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage(inputValue);
        }
    };

    return (
        <div className="app-container">
            <ParticleBackground />
            {/* User Menu */}
            <div className="user-menu-container">
                <button
                    className="user-avatar-btn"
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    title={user.name || 'User'}
                >
                    {user.name ? user.name.charAt(0).toUpperCase() : <User size={20} />}
                </button>

                {showUserMenu && (
                    <div className="user-dropdown">
                        <button
                            className="dropdown-item"
                            onClick={() => {
                                setShowProfileModal(true);
                                setShowUserMenu(false);
                            }}
                        >
                            <Settings size={16} />
                            Edit Profile
                        </button>
                        <button
                            className="dropdown-item logout"
                            onClick={handleLogout}
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                )}
            </div>

            <ProfileModal
                isOpen={showProfileModal}
                onClose={() => setShowProfileModal(false)}
                userId={userId}
            />

            {/* Header / Logo Area */}
            <div className={`hero-section ${!showWelcome ? 'minimized' : ''}`}>
                <div className="logo-container">
                    <div className="custom-logo-wrapper" style={{
                        background: 'transparent',
                        width: '80px',
                        height: '80px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        boxShadow: '0 0 15px rgba(45, 212, 191, 0.5)'
                    }}>
                        <img
                            src={logoImg}
                            alt="FitAura Logo"
                            className="custom-logo"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                filter: 'brightness(1.1)'
                            }}
                        />
                    </div>
                    <h1>FitAura</h1>
                </div>
                <p className="subtitle">AI-POWERED DIET & FITNESS MULTI-AGENT SYSTEM</p>

                {/* Central Mesh Animation (Visible only on welcome) */}
                {showWelcome && (
                    <div className="mesh-container">
                        <div className="orbit-circle outer">
                            <div className="orbit-icon icon-1"><Salad size={22} color="#fff" /></div>
                            <div className="orbit-icon icon-2"><Dumbbell size={22} color="#fbbf24" /></div>
                            <div className="orbit-icon icon-3"><User size={22} color="#f472b6" /></div>
                            <div className="orbit-icon icon-4"><Moon size={22} color="#60a5fa" /></div>
                            <div className="orbit-icon icon-5"><Activity size={22} color="#f87171" /></div>
                        </div>
                        <div className="center-pulse">
                            <Heart size={40} fill="#f43f5e" color="#f43f5e" />
                        </div>
                    </div>
                )}
            </div>

            {/* Chat Area */}
            <div className={`chat-interface ${!showWelcome ? 'active' : ''}`}>
                <div className="messages-scroll">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`message-wrapper ${msg.sender === 'user' ? 'user' : 'ai'}`}
                        >
                            <div className="message-bubble">
                                <ReactMarkdown>{msg.text}</ReactMarkdown>
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="message-wrapper ai">
                            <div className="message-bubble loading">
                                <div className="typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                <span className="loading-text">{loadingText}</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="input-section">
                {showWelcome && (
                    <div className="quick-suggestions-row">
                        {QUICK_SUGGESTIONS.map((suggestion, index) => (
                            <button
                                key={index}
                                className="suggestion-pill"
                                onClick={() => handleSendMessage(suggestion.text)}
                            >
                                {suggestion.icon}
                                <span>{suggestion.text}</span>
                            </button>
                        ))}
                    </div>
                )}

                <div className="glass-input-wrapper">
                    <Heart className="input-icon" size={20} />
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask about your diet, workout, or wellness goals..."
                        disabled={isLoading}
                    />
                    <button
                        className="send-btn"
                        onClick={() => handleSendMessage(inputValue)}
                        disabled={!inputValue.trim() || isLoading}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;

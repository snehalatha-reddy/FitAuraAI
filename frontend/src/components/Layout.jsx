// src/components/Layout.jsx
import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  History,
  BookOpen,
  LogOut,
  Brain,
  UserPen
} from 'lucide-react';
import { colors, gradients } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/fitaura_logo.png';
import ProfileModal from './ProfileModal';

const Layout = ({ children }) => {
  // const navigate = useNavigate();
  const { logout, user } = useAuth(); // Context provides user and logout
  const location = useLocation();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  // const user = JSON.parse(localStorage.getItem('user') || '{}'); // Removed, now from context

  const handleLogout = () => {
    logout();
    // Context logout clears storage
  };

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/history', icon: History, label: 'History' },
    { path: '/resources', icon: BookOpen, label: 'Resources' },
  ];

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      background: 'radial-gradient(circle at top, #1f2937 0, #020617 45%, #000 100%)',
      color: 'white',
      overflow: 'hidden'
    }}>
      {/* Sidebar */}
      <div style={{
        width: '260px',
        background: 'rgba(15, 23, 42, 0.6)',
        borderRight: `1px solid ${colors.neutral[800]} `,
        display: 'flex',
        flexDirection: 'column',
        backdropFilter: 'blur(10px)',
        zIndex: 50
      }}>
        {/* Logo Area */}
        <div style={{
          padding: '1.5rem',
          borderBottom: `1px solid ${colors.neutral[800]} `,
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <div style={{
            width: '45px',
            height: '45px',
            borderRadius: '50%',
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            boxShadow: '0 0 10px rgba(45, 212, 191, 0.8)',
          }}>
            <img
              src={logo}
              alt="FitAura"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(1.1)'
              }}
            />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>FitAura AI</span>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.875rem 1rem',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  color: isActive ? 'white' : colors.neutral[400],
                  background: isActive ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                  border: isActive ? `1px solid ${colors.primary[500]} 30` : '1px solid transparent',
                  transition: 'all 0.2s ease',
                  fontSize: '0.95rem',
                  fontWeight: isActive ? 500 : 400
                }}
              >
                <Icon size={20} color={isActive ? colors.primary[400] : 'currentColor'} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* User Footer */}
        <div style={{
          padding: '1.5rem',
          borderTop: `1px solid ${colors.neutral[800]} `,
          background: 'rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: gradients.secondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.1rem',
              fontWeight: '600'
            }}>
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontSize: '0.9rem', fontWeight: '500', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                {user.name || 'User'}
              </p>
              <p style={{ fontSize: '0.75rem', color: colors.neutral[500], whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                {user.email || 'Free Plan'}
              </p>
            </div>

            {/* Edit Profile Button */}
            <button
              onClick={() => setIsProfileModalOpen(true)}
              title="Edit Profile"
              style={{
                marginLeft: 'auto',
                background: 'transparent',
                border: 'none',
                color: colors.neutral[400],
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.color = 'white'}
              onMouseOut={(e) => e.currentTarget.style.color = colors.neutral[400]}
            >
              <UserPen size={18} />
            </button>
          </div>

          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              background: 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${colors.error} 30`,
              borderRadius: '8px',
              color: colors.error,
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        position: 'relative'
      }}>
        {children}
      </div>

      {/* Profile Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userId={user.id}
      />
    </div>
  );
};

export default Layout;
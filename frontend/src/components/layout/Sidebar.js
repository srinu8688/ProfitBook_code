import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const NAV = [
  {
    label: 'Main',
    items: [
      { icon: '🏠', name: 'Overview', page: 'overview' },
      { icon: '📊', name: 'Research Calls', page: 'research', badge: 'NEW' },
      { icon: '📈', name: 'Market Movers', page: 'market' },
    ],
  },
  {
    label: 'Company',
    items: [
      { icon: '🛠️', name: 'Services', page: 'services' },
      { icon: '💳', name: 'Pricing', page: 'pricing' },
      { icon: '🏢', name: 'About Us', page: 'about' },
      { icon: '📬', name: 'Contact', page: 'contact' },
    ],
  },
];

const Sidebar = ({ activePage, setActivePage }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.fullName
    ? user.fullName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : 'U';

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <aside className="fr-sidebar">
      <div className="fr-sidebar-logo">
        <div className="fr-logo-badge">
          <div className="fr-logo-icon">F</div>
          <div>
            <div className="fr-logo-name">Facto Research</div>
            <div className="fr-logo-sub">SEBI Registered</div>
          </div>
        </div>
      </div>

      <nav className="fr-sidebar-nav">
        {NAV.map(section => (
          <div key={section.label}>
            <div className="fr-nav-label">{section.label}</div>
            {section.items.map(item => (
              <button
                key={item.page}
                className={`fr-nav-item ${activePage === item.page ? 'active' : ''}`}
                onClick={() => setActivePage(item.page)}
              >
                <span className="fr-nav-icon">{item.icon}</span>
                <span>{item.name}</span>
                {item.badge && <span className="fr-nav-badge">{item.badge}</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="fr-sidebar-footer">
        <div className="fr-sidebar-user">
          <div className="fr-avatar">{initials}</div>
          <div className="fr-user-info">
            <div className="fr-user-name">{user?.fullName || 'User'}</div>
            <div className="fr-user-role">Investor</div>
          </div>
          <button className="fr-logout-btn" onClick={handleLogout} title="Logout">⏻</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

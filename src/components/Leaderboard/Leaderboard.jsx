import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getUsers } from '../../firebase/firestore';
import { FaTrophy, FaMedal, FaUser, FaStar, FaCode, FaRocket, FaCrown, FaAward } from 'react-icons/fa';
import { BADGES, POINTS } from '../../utils/constants';
import './Leaderboard.css';

const Leaderboard = () => {
  const { userData } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('points');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankBadge = (index) => {
    switch (index) {
      case 0:
        return <FaCrown className="rank-icon gold" />;
      case 1:
        return <FaMedal className="rank-icon silver" />;
      case 2:
        return <FaMedal className="rank-icon bronze" />;
      default:
        return <span className="rank-number">#{index + 1}</span>;
    }
  };

  const getRankClass = (index) => {
    switch (index) {
      case 0:
        return 'rank-gold';
      case 1:
        return 'rank-silver';
      case 2:
        return 'rank-bronze';
      default:
        return '';
    }
  };

  const getFilteredUsers = () => {
    let filtered = [...users];

    // Sort based on filter
    if (filter === 'points') {
      filtered.sort((a, b) => (b.points || 0) - (a.points || 0));
    } else if (filter === 'events') {
      filtered.sort((a, b) => (b.eventsAttended?.length || 0) - (a.eventsAttended?.length || 0));
    } else if (filter === 'badges') {
      filtered.sort((a, b) => (b.badges?.length || 0) - (a.badges?.length || 0));
    } else if (filter === 'recent') {
      filtered.sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
        const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
        return dateB - dateA;
      });
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.charAt(0).toUpperCase();
  };

  const getBadgeIcon = (badgeId) => {
    const badge = BADGES.find(b => b.id === badgeId);
    return badge?.icon || '🏅';
  };

  const getBadgeName = (badgeId) => {
    const badge = BADGES.find(b => b.id === badgeId);
    return badge?.name || badgeId;
  };

  const getLevel = (points) => {
    if (points >= 500) return { level: 'Legend', icon: '👑', color: '#fbbc04' };
    if (points >= 300) return { level: 'Master', icon: '⭐', color: '#4285f4' };
    if (points >= 200) return { level: 'Expert', icon: '🚀', color: '#34a853' };
    if (points >= 100) return { level: 'Enthusiast', icon: '💪', color: '#ea4335' };
    return { level: 'Beginner', icon: '🌱', color: '#9e9e9e' };
  };

  const getPointsBreakdown = (points) => {
    return [
      { label: 'Events Attended', value: Math.floor(points / 10) * 10 || 0 },
      { label: 'Contributions', value: Math.floor(points / 5) || 0 },
      { label: 'Achievements', value: Math.floor(points / 20) || 0 }
    ];
  };

  const filteredUsers = getFilteredUsers();

  if (loading) {
    return (
      <div className="leaderboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading leaderboard...</p>
      </div>
    );
  }

  return (
    <div className="leaderboard-page">
      {/* Header */}
      <div className="leaderboard-header">
        <div className="header-left">
          <FaTrophy className="header-icon" />
          <div>
            <h1>Leaderboard</h1>
            <p>See who's making the biggest impact in our community</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-number">{users.length}</span>
            <span className="stat-label">Total Members</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {users.reduce((sum, user) => sum + (user.points || 0), 0)}
            </span>
            <span className="stat-label">Total Points</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {users.reduce((sum, user) => sum + (user.eventsAttended?.length || 0), 0)}
            </span>
            <span className="stat-label">Total Attendances</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="leaderboard-controls">
        <div className="search-box">
          <FaUser className="search-icon" />
          <input
            type="text"
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'points' ? 'active' : ''}`}
            onClick={() => setFilter('points')}
          >
            <FaStar /> Top Points
          </button>
          <button
            className={`filter-btn ${filter === 'events' ? 'active' : ''}`}
            onClick={() => setFilter('events')}
          >
            <FaCode /> Most Events
          </button>
          <button
            className={`filter-btn ${filter === 'badges' ? 'active' : ''}`}
            onClick={() => setFilter('badges')}
          >
            <FaAward /> Most Badges
          </button>
          <button
            className={`filter-btn ${filter === 'recent' ? 'active' : ''}`}
            onClick={() => setFilter('recent')}
          >
            <FaRocket /> New Members
          </button>
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="leaderboard-list">
        {filteredUsers.length === 0 ? (
          <div className="no-results">
            <FaUser className="no-results-icon" />
            <h3>No Members Found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredUsers.map((user, index) => {
            const level = getLevel(user.points || 0);
            const isCurrentUser = user.uid === userData?.uid;

            return (
              <div
                key={user.id}
                className={`leaderboard-item ${getRankClass(index)} ${isCurrentUser ? 'current-user' : ''}`}
              >
                {/* Rank */}
                <div className="rank-column">
                  {getRankBadge(index)}
                </div>

                {/* Avatar */}
                <div className="avatar-column">
                  <div className={`user-avatar ${isCurrentUser ? 'current-user-avatar' : ''}`}>
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName} />
                    ) : (
                      getInitials(user.displayName)
                    )}
                  </div>
                </div>

                {/* User Info */}
                <div className="user-info-column">
                  <div className="user-name">
                    {user.displayName || 'Anonymous User'}
                    {isCurrentUser && <span className="you-badge">You</span>}
                    {user.role === 'core_team' && (
                      <span className="role-badge core-team">Core Team</span>
                    )}
                    {user.role === 'lead' && (
                      <span className="role-badge lead">Lead</span>
                    )}
                  </div>
                  <div className="user-meta">
                    <span className="user-email">{user.email}</span>
                    <span className="user-level">
                      {level.icon} {level.level}
                    </span>
                  </div>
                  {user.badges && user.badges.length > 0 && (
                    <div className="user-badges">
                      {user.badges.slice(0, 5).map((badgeId, i) => (
                        <span key={i} className="badge-icon" title={getBadgeName(badgeId)}>
                          {getBadgeIcon(badgeId)}
                        </span>
                      ))}
                      {user.badges.length > 5 && (
                        <span className="badge-more">+{user.badges.length - 5}</span>
                      )}
                    </div>
                  )}
                </div>

                {/* Stats */}
                <div className="stats-column">
                  <div className="stat-block">
                    <span className="stat-value">{user.points || 0}</span>
                    <span className="stat-label-small">Points</span>
                  </div>
                  <div className="stat-block">
                    <span className="stat-value">{user.eventsAttended?.length || 0}</span>
                    <span className="stat-label-small">Events</span>
                  </div>
                  <div className="stat-block">
                    <span className="stat-value">{user.badges?.length || 0}</span>
                    <span className="stat-label-small">Badges</span>
                  </div>
                </div>

                {/* Level Progress */}
                <div className="level-column">
                  <div className="level-progress">
                    <div className="level-info">
                      <span className="level-label">{level.icon} {level.level}</span>
                      <span className="level-points">{user.points || 0} pts</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${Math.min(((user.points || 0) % 100) / 100 * 100, 100)}%`,
                          background: level.color
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Points System Info */}
      <div className="points-system-info">
        <h2>How to Earn Points</h2>
        <div className="points-grid">
          <div className="points-card">
            <div className="points-icon">📚</div>
            <div className="points-details">
              <h4>Attend Events</h4>
              <p>+{POINTS.EVENT_ATTENDANCE} points per event</p>
            </div>
          </div>
          <div className="points-card">
            <div className="points-icon">🎤</div>
            <div className="points-details">
              <h4>Be a Speaker</h4>
              <p>+{POINTS.SPEAKER} points per talk</p>
            </div>
          </div>
          <div className="points-card">
            <div className="points-icon">🤝</div>
            <div className="points-details">
              <h4>Contribute</h4>
              <p>+{POINTS.CONTRIBUTOR} points per contribution</p>
            </div>
          </div>
          <div className="points-card">
            <div className="points-icon">🏆</div>
            <div className="points-details">
              <h4>Win Hackathons</h4>
              <p>+{POINTS.HACKATHON_WINNER} points per win</p>
            </div>
          </div>
          <div className="points-card">
            <div className="points-icon">🧠</div>
            <div className="points-details">
              <h4>Mentor Others</h4>
              <p>+{POINTS.MENTOR} points per mentee</p>
            </div>
          </div>
          <div className="points-card">
            <div className="points-icon">📝</div>
            <div className="points-details">
              <h4>Write Blogs</h4>
              <p>+{POINTS.BLOG_POST} points per blog</p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="achievements-section">
        <h2>Available Badges</h2>
        <div className="badges-grid">
          {BADGES.map((badge) => (
            <div key={badge.id} className="badge-card">
              <div className="badge-icon-large">{badge.icon}</div>
              <h4>{badge.name}</h4>
              <p>{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
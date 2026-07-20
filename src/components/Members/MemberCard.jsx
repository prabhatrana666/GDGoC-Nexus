import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaCalendar, FaStar, FaTrophy, FaAward, FaCode, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { BADGES } from '../../utils/constants';
import './MemberCard.css';

const MemberCard = ({ member, viewMode, isCurrentUser }) => {
  const [expanded, setExpanded] = useState(false);

  const getInitials = (name) => {
    if (!name) return '?';
    return name.charAt(0).toUpperCase();
  };

  const getLevel = (points) => {
    if (points >= 500) return { label: 'Legend', icon: '👑', color: '#fbbc04' };
    if (points >= 300) return { label: 'Master', icon: '⭐', color: '#4285f4' };
    if (points >= 200) return { label: 'Expert', icon: '🚀', color: '#34a853' };
    if (points >= 100) return { label: 'Enthusiast', icon: '💪', color: '#ea4335' };
    return { label: 'Beginner', icon: '🌱', color: '#9e9e9e' };
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'core_team':
        return { label: 'Core Team', color: '#4285f4', icon: '⭐' };
      case 'lead':
        return { label: 'Lead', color: '#fbbc04', icon: '👑' };
      case 'admin':
        return { label: 'Admin', color: '#ea4335', icon: '🛡️' };
      default:
        return { label: 'Member', color: '#9e9e9e', icon: '👤' };
    }
  };

  const getBadgeIcon = (badgeId) => {
    const badge = BADGES.find(b => b.id === badgeId);
    return badge?.icon || '🏅';
  };

  const getBadgeName = (badgeId) => {
    const badge = BADGES.find(b => b.id === badgeId);
    return badge?.name || badgeId;
  };

  const formatDate = (date) => {
    if (!date) return 'Recently joined';
    try {
      const d = date.toDate ? date.toDate() : new Date(date);
      return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return 'Recently joined';
    }
  };

  const level = getLevel(member.points || 0);
  const role = getRoleBadge(member.role);
  const displaySkills = member.skills?.slice(0, 5) || [];
  const remainingSkills = member.skills?.length - 5 || 0;

  if (viewMode === 'list') {
    return (
      <div className={`member-card list-view ${isCurrentUser ? 'current-user' : ''}`}>
        <div className="member-row">
          {/* Avatar */}
          <div className="member-avatar-large">
            {member.photoURL ? (
              <img src={member.photoURL} alt={member.displayName} />
            ) : (
              getInitials(member.displayName)
            )}
            {isCurrentUser && <span className="you-badge">You</span>}
          </div>

          {/* Info */}
          <div className="member-info-list">
            <div className="member-name-row">
              <span className="member-name">{member.displayName || 'Anonymous'}</span>
              <span className="member-role" style={{ background: role.color + '20', color: role.color }}>
                {role.icon} {role.label}
              </span>
              <span className="member-level" style={{ color: level.color }}>
                {level.icon} {level.label}
              </span>
            </div>
            <div className="member-details-row">
              <span className="detail-item">
                <FaEnvelope className="detail-icon" />
                {member.email}
              </span>
              {member.branch && (
                <span className="detail-item">
                  <FaCode className="detail-icon" />
                  {member.branch}
                </span>
              )}
              <span className="detail-item">
                <FaCalendar className="detail-icon" />
                Joined {formatDate(member.createdAt)}
              </span>
            </div>
            {displaySkills.length > 0 && (
              <div className="member-skills">
                {displaySkills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
                {remainingSkills > 0 && (
                  <span className="skill-tag more">+{remainingSkills}</span>
                )}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="member-stats-list">
            <div className="stat-block">
              <span className="stat-value">{member.points || 0}</span>
              <span className="stat-label">Points</span>
            </div>
            <div className="stat-block">
              <span className="stat-value">{member.eventsAttended?.length || 0}</span>
              <span className="stat-label">Events</span>
            </div>
            <div className="stat-block">
              <span className="stat-value">{member.badges?.length || 0}</span>
              <span className="stat-label">Badges</span>
            </div>
          </div>

          {/* Badges Preview */}
          {member.badges && member.badges.length > 0 && (
            <div className="badges-preview">
              {member.badges.slice(0, 3).map((badgeId, index) => (
                <span key={index} className="badge-icon" title={getBadgeName(badgeId)}>
                  {getBadgeIcon(badgeId)}
                </span>
              ))}
              {member.badges.length > 3 && (
                <span className="badge-more">+{member.badges.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className={`member-card grid-view ${isCurrentUser ? 'current-user' : ''}`}>
      <div className="member-card-header">
        <div className="member-avatar">
          {member.photoURL ? (
            <img src={member.photoURL} alt={member.displayName} />
          ) : (
            getInitials(member.displayName)
          )}
          {isCurrentUser && <span className="you-badge">You</span>}
        </div>
        <div className="member-level-badge" style={{ background: level.color + '20', color: level.color }}>
          {level.icon} {level.label}
        </div>
      </div>

      <div className="member-card-body">
        <div className="member-name-role">
          <h3 className="member-name">{member.displayName || 'Anonymous'}</h3>
          <span className="member-role" style={{ background: role.color + '20', color: role.color }}>
            {role.icon} {role.label}
          </span>
        </div>

        <div className="member-email">
          <FaEnvelope className="email-icon" />
          <span>{member.email}</span>
        </div>

        {member.branch && (
          <div className="member-branch">
            <FaCode className="branch-icon" />
            <span>{member.branch}</span>
          </div>
        )}

        <div className="member-stats">
          <div className="stat-block">
            <FaStar className="stat-icon" />
            <div>
              <span className="stat-value">{member.points || 0}</span>
              <span className="stat-label">Points</span>
            </div>
          </div>
          <div className="stat-block">
            <FaTrophy className="stat-icon" />
            <div>
              <span className="stat-value">{member.eventsAttended?.length || 0}</span>
              <span className="stat-label">Events</span>
            </div>
          </div>
          <div className="stat-block">
            <FaAward className="stat-icon" />
            <div>
              <span className="stat-value">{member.badges?.length || 0}</span>
              <span className="stat-label">Badges</span>
            </div>
          </div>
        </div>

        {member.badges && member.badges.length > 0 && (
          <div className="member-badges">
            <div className="badges-label">Badges</div>
            <div className="badges-container">
              {member.badges.slice(0, 4).map((badgeId, index) => (
                <span key={index} className="badge-icon" title={getBadgeName(badgeId)}>
                  {getBadgeIcon(badgeId)}
                </span>
              ))}
              {member.badges.length > 4 && (
                <span className="badge-more">+{member.badges.length - 4}</span>
              )}
            </div>
          </div>
        )}

        {member.skills && member.skills.length > 0 && (
          <div className="member-skills">
            {displaySkills.map(skill => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
            {remainingSkills > 0 && (
              <span className="skill-tag more">+{remainingSkills}</span>
            )}
          </div>
        )}

        <div className="member-joined">
          <FaCalendar className="joined-icon" />
          <span>Joined {formatDate(member.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default MemberCard;
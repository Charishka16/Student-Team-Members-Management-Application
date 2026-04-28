import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './ViewMembersPage.css';

function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await axios.get('/api/members');
      setMembers(res.data);
    } catch (err) {
      setError('Failed to load members. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">LOADING MEMBERS</div>;

  return (
    <div className="page-container">
      <div className="view-header">
        <h1>MEET OUR AMAZING TEAM</h1>
        <p>{members.length} member{members.length !== 1 ? 's' : ''} in Team Blue</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {members.length === 0 && !error ? (
        <div className="no-members">
          <p>😕 No members yet.</p>
          <Link to="/add" className="btn btn-primary">Add First Member</Link>
        </div>
      ) : (
        <div className="members-grid">
          {members.map(member => (
            <div className="member-card" key={member._id}>
              <div className="member-img-wrap">
                {member.image ? (
                  <img
                    src={`http://localhost:5000/uploads/${member.image}`}
                    alt={member.name}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/200x200?text=No+Image'; }}
                  />
                ) : (
                  <div className="member-no-img">👤</div>
                )}
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-roll">Roll Number: {member.roll}</p>
              </div>
              <Link to={`/member/${member._id}`} className="btn btn-secondary view-btn">
                VIEW DETAILS
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMembersPage;

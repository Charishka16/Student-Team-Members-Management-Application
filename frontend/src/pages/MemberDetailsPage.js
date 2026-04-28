import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './MemberDetailsPage.css';

function MemberDetailsPage() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await axios.get(`/api/members/${id}`);
        setMember(res.data);
      } catch (err) {
        setError('Member not found or server error.');
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  if (loading) return <div className="loading">LOADING MEMBER</div>;
  if (error) return (
    <div className="page-container">
      <div className="alert alert-error">{error}</div>
      <Link to="/view" className="btn btn-secondary">← Back to Members</Link>
    </div>
  );

  const hobbiesArr = member.hobbies
    ? member.hobbies.split(',').map(h => h.trim()).filter(Boolean)
    : [];

  return (
    <div className="page-container">
      <Link to="/view" className="back-link">← Back to Members</Link>

      <div className="detail-card">
        {/* Profile Image */}
        <div className="detail-img-section">
          {member.image ? (
            <img
              src={`http://localhost:5000/uploads/${member.image}`}
              alt={member.name}
              className="detail-img"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'; }}
            />
          ) : (
            <div className="detail-no-img">👤</div>
          )}
        </div>

        {/* Member Info */}
        <div className="detail-info">
          <h1 className="detail-name">{member.name}</h1>
          <p className="detail-role">{member.role} · {member.year}</p>

          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Roll Number</span>
              <span className="detail-value">{member.roll}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Degree</span>
              <span className="detail-value">{member.degree}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email</span>
              <span className="detail-value">{member.email}</span>
            </div>
            {member.project && (
              <div className="detail-item">
                <span className="detail-label">Project</span>
                <span className="detail-value">{member.project}</span>
              </div>
            )}
            {member.certificate && (
              <div className="detail-item">
                <span className="detail-label">Certificate</span>
                <span className="detail-value">{member.certificate}</span>
              </div>
            )}
            {member.internship && (
              <div className="detail-item">
                <span className="detail-label">Internship</span>
                <span className="detail-value">{member.internship}</span>
              </div>
            )}
          </div>

          {member.aboutAim && (
            <div className="detail-aim">
              <span className="detail-label">About Your Aim</span>
              <p>{member.aboutAim}</p>
            </div>
          )}

          {hobbiesArr.length > 0 && (
            <div className="detail-hobbies-section">
              <span className="detail-label">Hobbies</span>
              <div className="hobbies-tags">
                {hobbiesArr.map((h, i) => (
                  <span key={i} className="hobby-tag">{h}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MemberDetailsPage;

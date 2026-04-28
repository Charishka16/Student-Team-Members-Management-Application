import React, { useState } from 'react';
import axios from 'axios';
import './AddMemberPage.css';

function AddMemberPage() {
  const [formData, setFormData] = useState({
    name: '', roll: '', year: '', degree: '', role: '', email: '',
    project: '', hobbies: '', certificate: '', internship: '', aboutAim: ''
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.roll.trim()) newErrors.roll = 'Roll Number is required';
    if (!formData.year.trim()) newErrors.year = 'Year is required';
    if (!formData.degree.trim()) newErrors.degree = 'Degree is required';
    if (!formData.role.trim()) newErrors.role = 'Role is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setMessage({ text: '', type: '' });

    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (image) data.append('image', image);

    try {
      await axios.post('/api/members', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ text: '✅ Member added successfully!', type: 'success' });
      setFormData({
        name: '', roll: '', year: '', degree: '', role: '', email: '',
        project: '', hobbies: '', certificate: '', internship: '', aboutAim: ''
      });
      setImage(null);
      setPreview(null);
    } catch (err) {
      setMessage({ text: '❌ Error: ' + (err.response?.data?.error || 'Server error'), type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="add-header">
        <h1>Add Team Member</h1>
        <p>Fill in the details below to add a new member to the team</p>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type}`}>{message.text}</div>
      )}

      <form className="member-form" onSubmit={handleSubmit}>
        {/* Profile Image Upload */}
        <div className="image-upload-section">
          <div className="image-preview">
            {preview
              ? <img src={preview} alt="Preview" />
              : <div className="image-placeholder">📷<br /><small>Upload Photo</small></div>
            }
          </div>
          <label className="upload-label">
            Browse Photo
            <input type="file" accept="image/*" onChange={handleImageChange} hidden />
          </label>
        </div>

        <div className="form-grid">
          <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
            <label>Full Name *</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className={`form-group ${errors.roll ? 'has-error' : ''}`}>
            <label>Roll Number *</label>
            <input type="text" name="roll" value={formData.roll} onChange={handleChange} placeholder="e.g. RA2111003010023" />
            {errors.roll && <span className="error-msg">{errors.roll}</span>}
          </div>

          <div className={`form-group ${errors.year ? 'has-error' : ''}`}>
            <label>Year *</label>
            <input type="text" name="year" value={formData.year} onChange={handleChange} placeholder="e.g. 2024" />
            {errors.year && <span className="error-msg">{errors.year}</span>}
          </div>

          <div className={`form-group ${errors.degree ? 'has-error' : ''}`}>
            <label>Degree *</label>
            <input type="text" name="degree" value={formData.degree} onChange={handleChange} placeholder="e.g. B.Tech" />
            {errors.degree && <span className="error-msg">{errors.degree}</span>}
          </div>

          <div className={`form-group ${errors.role ? 'has-error' : ''}`}>
            <label>Role *</label>
            <input type="text" name="role" value={formData.role} onChange={handleChange} placeholder="e.g. Full Stack Developer" />
            {errors.role && <span className="error-msg">{errors.role}</span>}
          </div>

          <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
            <label>Email *</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="example@srmist.edu.in" />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group full-width">
            <label>About Project</label>
            <textarea name="project" value={formData.project} onChange={handleChange} placeholder="Describe your project..." rows={3} />
          </div>

          <div className="form-group">
            <label>Hobbies (comma separated)</label>
            <input type="text" name="hobbies" value={formData.hobbies} onChange={handleChange} placeholder="e.g. reading, coding, gaming" />
          </div>

          <div className="form-group">
            <label>Certificate</label>
            <input type="text" name="certificate" value={formData.certificate} onChange={handleChange} placeholder="e.g. AWS, Fullstack" />
          </div>

          <div className="form-group">
            <label>Internship</label>
            <input type="text" name="internship" value={formData.internship} onChange={handleChange} placeholder="e.g. Cloud Computing at XYZ" />
          </div>

          <div className="form-group full-width">
            <label>About Your Aim</label>
            <textarea name="aboutAim" value={formData.aboutAim} onChange={handleChange} placeholder="What is your goal/aim..." rows={3} />
          </div>
        </div>

        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
          {loading ? 'Submitting...' : 'SUBMIT'}
        </button>
      </form>
    </div>
  );
}

export default AddMemberPage;

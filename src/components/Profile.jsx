import React, { useState, useEffect, useCallback } from 'react';
import './profilePage.css'; // Use App.css for styles
import { profileData } from '../data/profileData'; // For other static sections
import teamService from '../services/teamService';
import ProfileForm from './ProfileForm.jsx';

// Import Material-UI components and icons
import { Avatar, Button, Box, Typography, IconButton, CircularProgress, Alert } from '@mui/material';
import {
  PersonOutlineOutlined,
  FolderOutlined,
  AccountTreeOutlined,
  LogoutOutlined,
  Twitter,
  Language,
  GitHub,
} from '@mui/icons-material';

function Profile() {
  // State for the dynamic "Teams" section
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [memberToEdit, setMemberToEdit] = useState(null);

  // Destructure mock data for static parts of the page
  const { user, banner, profileInfo, projects } = profileData;

  const fetchTeamMembers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await teamService.getMembers();
      setTeamMembers(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch team members.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeamMembers();
  }, [fetchTeamMembers]);

  const handleAddClick = () => {
    setMemberToEdit(null);
    setIsFormVisible(true);
  };

  const handleEditClick = (member) => {
    setMemberToEdit(member);
    setIsFormVisible(true);
  };

  const handleCancelForm = () => {
    setIsFormVisible(false);
    setMemberToEdit(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this member?')) {
      try {
        await teamService.deleteMember(id);
        fetchTeamMembers(); // Refresh the list
      } catch (err) {
        setError('Failed to remove member.');
        console.error(err);
      }
    }
  };

  const handleSave = async (formData) => {
    try {
      if (memberToEdit) {
        // The API for update is not specified, but we assume it might just take the role.
        // The API for DELETE uses memberProfileId as the ID.
        await teamService.updateMember(memberToEdit.memberProfileId, { role: formData.role });
        setError('Note: The backend API for updating a member is not defined. This is a mock action.');
      } else {
        const newMemberPayload = {
          ...formData,
          addedByProfileId: 'current-user-id-placeholder', // This should be replaced with the actual logged-in user's ID
          addedAt: new Date().toISOString(),
        };
        await teamService.addMember(newMemberPayload);
      }
      setIsFormVisible(false);
      setMemberToEdit(null);
      fetchTeamMembers(); // Refresh the list
    } catch (err) {
      const action = memberToEdit ? 'update' : 'add';
      setError(`Failed to ${action} member. The memberProfileId might already exist or be invalid.`);
      console.error(err);
    }
  };

  return (
    <Box className="app-container">
      {/* Sidebar */}
      <Box component="aside" className="sidebar">
        <Typography variant="h5" component="h1" fontWeight="bold" mb={6}>META</Typography>
        <Box component="nav">
          <Button startIcon={<PersonOutlineOutlined />} fullWidth sx={{ justifyContent: 'flex-start', p: 1.5, mb: 1, bgcolor: 'var(--card-bg)', color: 'var(--text-light)', textTransform: 'none' }}>Profile</Button>
          <Button startIcon={<FolderOutlined />} fullWidth sx={{ justifyContent: 'flex-start', p: 1.5, mb: 1, color: 'var(--text-light)', textTransform: 'none' }}>Files</Button>
          <Button startIcon={<AccountTreeOutlined />} fullWidth sx={{ justifyContent: 'flex-start', p: 1.5, color: 'var(--text-light)', textTransform: 'none' }}>Project</Button>
        </Box>
      </Box>

      {/* Main Content */}
      <Box component="main" className="main-content">
        <div className='header-container'>
        <header className="main-header">
          <Typography variant="h4" fontWeight="bold" style={{color:'black'}}>Profile</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button startIcon={<LogoutOutlined />} sx={{ color: 'var(--main-bg)', textTransform: 'none' }}>Sign Out</Button>
            <Avatar sx={{ bgcolor: '#4A4A4A' }} />
          </Box>
          
        </header>
        

        {/* Profile Banner */}
        <section className="profile-banner">
          <div className="profile-banner-left"> 
            <img src={user.avatarUrl} alt={user.name} />
            <Box>
              <Typography variant="h3" fontWeight="bold">{banner.title}</Typography>
              <Typography variant="body2" sx={{ maxWidth: '500px', mt: 0.5 }}>{banner.description}</Typography>
            </Box>
          </div>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button variant="contained" sx={{ bgcolor: 'rgba(0, 0, 0, 0.42)', '&:hover': { bgcolor: '#00FFA3' } }}>CREATE TEAM</Button>
            <Button variant="contained" sx={{ bgcolor: 'rgba(0, 0, 0, 0.42)', '&:hover': { bgcolor: '#00FFA3' } }}>EDIT DETAILS</Button>
          </Box>
        </section>
        </div>
        

        {/* Content Grid */}
        <Box className="content-grid">
          <Box className="card">
            <Typography variant="h6" fontWeight="bold" mb={2}>Profile Information</Typography>
            <Typography variant="body2" color="var(--text-dark)" mb={3}>{profileInfo.description}</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography><strong>Full Name:</strong> <span style={{ color: 'var(--text-dark)' }}>{profileInfo.fullName}</span></Typography>
              <Typography><strong>Industry:</strong> <span style={{ color: 'var(--text-dark)' }}>{profileInfo.industry}</span></Typography>
              <Typography><strong>Role:</strong> <span style={{ color: 'var(--text-dark)' }}>{profileInfo.role}</span></Typography>
              <Typography><strong>Location:</strong> <span style={{ color: 'var(--text-dark)' }}>{profileInfo.location}</span></Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                <Typography><strong>Social Media:</strong></Typography>
                <IconButton component="a" href={profileInfo.socials.twitter} target="_blank" size="small"><Twitter fontSize="small" sx={{ color: 'var(--text-dark)' }} /></IconButton>
                <IconButton component="a" href={profileInfo.socials.website} target="_blank" size="small"><Language fontSize="small" sx={{ color: 'var(--text-dark)' }} /></IconButton>
                <IconButton component="a" href={profileInfo.socials.github} target="_blank" size="small"><GitHub fontSize="small" sx={{ color: 'var(--text-dark)' }} /></IconButton>
              </Box>
            </Box>
          </Box>

          <Box className="card">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">Teams</Typography>
              {!isFormVisible && (
                <Button onClick={handleAddClick} variant="contained" sx={{ bgcolor: 'var(--primary-green)', color: 'black', '&:hover': { bgcolor: '#00e693' } }}>ADD MEMBER</Button>
              )}
            </Box>

            {isFormVisible && (
              <ProfileForm
                memberToEdit={memberToEdit}
                onSave={handleSave}
                onCancel={handleCancelForm}
              />
            )}

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
                <CircularProgress />
              </Box>
            ) : (
              <Box>
                {teamMembers.map((member) => (
                  <Box key={member.memberProfileId} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1, borderRadius: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: 'var(--primary-green)', color: 'var(--primary-green)', borderRadius: 10 }} />
                      <Box>
                        <Typography fontWeight="500">{member.memberProfileId}</Typography>
                        <Typography variant="body2" color="var(--text-dark)">{member.role}</Typography>
                      </Box>
                    </Box>
                    <Box>
                      <Button onClick={() => handleEditClick(member)} sx={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>EDIT</Button>
                      <Button onClick={() => handleDelete(member.memberProfileId)} sx={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>REMOVE</Button>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Box>

          <Box className="card projects-card">
            <Typography variant="h6" fontWeight="bold">Projects</Typography>
            <Typography variant="body2" color="var(--text-dark)" mb={3}>Architects design houses</Typography>
            <Box className="project-grid">
              {projects.map(p => <Box key={p.id} className="project-item"></Box>)}
              <Box className="project-item-placeholder"></Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Profile;
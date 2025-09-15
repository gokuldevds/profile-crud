import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';

const ProfileForm = ({ memberToEdit, onSave, onCancel }) => {
  const [memberProfileId, setMemberProfileId] = useState('');
  const [role, setRole] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (memberToEdit) {
      setMemberProfileId(memberToEdit.memberProfileId);
      setRole(memberToEdit.role);
      setIsEditing(true);
    } else {
      setMemberProfileId('');
      setRole('');
      setIsEditing(false);
    }
  }, [memberToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!memberProfileId || !role) {
      // A simple validation
      return;
    }
    onSave({ memberProfileId, role });
  };

  const textFieldStyles = {
    '& .MuiInputBase-input': {
      color: 'var(--text-light)',
    },
    '& .MuiInputLabel-root': {
      color: 'var(--text-dark)',
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: 'var(--primary-green)',
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: 'var(--text-dark)',
      },
      '&:hover fieldset': {
        borderColor: 'var(--text-light)',
      },
      '&.Mui-focused fieldset': {
        borderColor: 'var(--primary-green)',
      },
    },
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4, p: 3, borderRadius: 2, bgcolor: 'var(--sidebar-bg)' }}>
      <Typography variant="h6" sx={{ mb: 1, color: 'var(--text-light)' }}>{isEditing ? 'Edit Member' : 'Add New Member'}</Typography>
      <TextField
        label="Member Profile ID"
        name="memberProfileId"
        value={memberProfileId}
        onChange={(e) => setMemberProfileId(e.target.value)}
        fullWidth
        required
        margin="normal"
        disabled={isEditing} // Usually, the ID is not editable
        sx={textFieldStyles}
      />
      <TextField
        label="Role"
        name="role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        fullWidth
        required
        margin="normal"
        helperText="Example: MANAGER, DEVELOPER"
        sx={{
          ...textFieldStyles,
          '& .MuiFormHelperText-root': {
            color: 'var(--text-dark)',
          },
        }}
      />
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
        {onCancel && (
          <Button
            variant="outlined"
            onClick={onCancel}
            sx={{
              color: 'var(--text-dark)',
              borderColor: 'var(--text-dark)',
              '&:hover': {
                color: 'var(--text-light)',
                borderColor: 'var(--text-light)',
              },
            }}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="contained"
          sx={{
            bgcolor: 'var(--primary-green)',
            color: 'black',
            '&:hover': {
              bgcolor: '#00e695',
            },
          }}
        >
          {isEditing ? 'Update' : 'Add'}
        </Button>
      </Box>
    </Box>
  );
};

export default ProfileForm;
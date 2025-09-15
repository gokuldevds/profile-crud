import { api } from '../api/apiClient';

const teamService = {
  // Read all team members
  getMembers: () => {
    return api.get('/teams');
  },

  // Create a new team member
  addMember: (memberData) => {
    return api.post('/teams', memberData);
  },

  // NOTE: The Swagger documentation does not specify an endpoint for updating a team member.
  // This is a placeholder assuming a PUT /api/teams/{id} endpoint might exist.
  updateMember: (id, memberData) => {
    return api.put(`/teams/${id}`, memberData);
  },

  // Delete a team member
  deleteMember: (id) => {
    return api.delete(`/teams/${id}`);
  },
};

export default teamService;
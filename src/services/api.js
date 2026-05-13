import axios from 'axios';

// Create an Axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Placeholder URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Faculty Endpoints
export const getFacultyList = async () => {
  // return await api.get('/faculty');
  return { data: [
    { id: 1, name: 'Dr. John Doe', department: 'Computer Science and Engineering', designation: 'Professor' },
    { id: 2, name: 'Prof. Jane Smith', department: 'Information Technology', designation: 'Associate Professor' }
  ]};
};

export const getFacultyProfile = async (id) => {
  // return await api.get(`/faculty/${id}`);
  return { data: { id, name: 'Dr. John Doe', department: 'Computer Science and Engineering', designation: 'Professor', email: 'john@example.com', phone: '1234567890' } };
};

export const updateFacultyProfile = async (id, data) => {
  // return await api.put(`/faculty/${id}`, data);
  return { data: { success: true } };
};

// Publication Endpoints
export const getPublications = async (facultyId) => {
  // return await api.get(`/publications?facultyId=${facultyId}`);
  return { data: [{ id: 1, title: 'AI in Healthcare', type: 'Journal', year: '2023' }] };
};

export const addPublication = async (data) => {
  // return await api.post('/publications', data);
  return { data: { success: true } };
};

// Leave Endpoints
export const getLeaveRequests = async () => {
  // return await api.get('/leaves');
  return { data: [{ id: 1, facultyName: 'Dr. John Doe', type: 'Casual Leave', status: 'Pending', dates: '10 Oct - 12 Oct' }] };
};

export const applyLeave = async (data) => {
  // return await api.post('/leaves', data);
  return { data: { success: true } };
};

export const updateLeaveStatus = async (id, status) => {
  // return await api.put(`/leaves/${id}/status`, { status });
  return { data: { success: true } };
};

// Feedback Endpoints
export const getFeedback = async (facultyId) => {
  // return await api.get(`/feedback?facultyId=${facultyId}`);
  return { data: [{ id: 1, course: 'Data Structures', rating: 4.5, comments: 'Great teaching' }] };
};

export default api;

import API from './axios';

// Auth
export const signupAPI = (data) => API.post('/auth/signup', data);
export const loginAPI = (data) => API.post('/auth/login', data);

// User
export const getProfileAPI = () => API.get('/user/profile');
export const updateProfileAPI = (data) => API.put('/user/update', data);

// Plan
export const generatePlanAPI = (data) => API.post('/plan/generate', data);
export const getPlanAPI = (userId) => API.get(`/plan/${userId}`);
export const markDoneAPI = (data) => API.put('/plan/markdone', data);

// Caption
export const getCaptionAPI = (dayId) => API.get(`/caption/${dayId}`);
export const regenerateCaptionAPI = (data) => API.post('/caption/regenerate', data);

// Progress
export const getProgressAPI = (userId) => API.get(`/progress/${userId}`);

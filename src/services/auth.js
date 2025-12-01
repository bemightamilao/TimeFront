import api from './api';

export const logout = async () => {
  try {
    await api.post('/logout'); // call backend
  } catch (err) {
    console.error(err);
  } finally {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
};

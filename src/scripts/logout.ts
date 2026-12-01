
const API_URL = '/api/accounts/logout';

const logoutButton = document.querySelector('#logout');

logoutButton?.addEventListener('click', async () => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('No se pudo cerrar la sesión.');
    }

    window.location.replace('/login');
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
  }
});

export {};

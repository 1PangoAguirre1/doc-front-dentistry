
const API_URL = 'http://10.91.15.250:8000/api/accounts/logout';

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
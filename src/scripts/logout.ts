import { logout } from "../lib/api/services/session";

const logoutButton = document.querySelector<HTMLButtonElement>("#logout");

logoutButton?.addEventListener("click", async () => {
  logoutButton.disabled = true;

  try {
    await logout();
    window.location.replace("/login");
  } catch (error) {
    console.error("Error al cerrar sesión:", error);
    logoutButton.disabled = false;
  }
});

export {};
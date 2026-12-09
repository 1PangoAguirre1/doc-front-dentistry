import type { LoginElements } from "./types";

export function getLoginElements(): LoginElements | null {
  const form = document.querySelector<HTMLFormElement>('#login-form');
  const identification = document.querySelector<HTMLInputElement>('#identification');
  const password = document.querySelector<HTMLInputElement>('#password');
  const branch = document.querySelector<HTMLSelectElement>('#branch');
  const submitButton = document.querySelector<HTMLButtonElement>('#login-button');
  const message = document.querySelector<HTMLParagraphElement>('#login-message');

  if (!form || !identification || !password || !branch || !submitButton || !message) {
    return null;
  }

  return { form, identification, password, branch, submitButton, message };
}

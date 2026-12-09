export type MessageType = 'error' | 'success' | 'neutral';

export interface LoginElements {
  form: HTMLFormElement;
  identification: HTMLInputElement;
  password: HTMLInputElement;
  branch: HTMLSelectElement;
  submitButton: HTMLButtonElement;
  message: HTMLParagraphElement;
}
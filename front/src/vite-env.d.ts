/// <reference types="vite/client" />

export {};

declare module 'axios' {
  export interface AxiosRequestConfig {
    /** When true, a failed `/auth/refresh` after 401 does not hard-redirect (e.g. session probe). */
    skipAuthRedirect?: boolean;
  }
}

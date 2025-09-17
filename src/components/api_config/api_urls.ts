export const API_URLS = {
  FORM: {
    GET_FORM: "/api/thejushomes/",
    POST_FORM: "/api/thejushomes/",
    PATCH_FORM_BY_UUID: (id: string | number) => `/api/thejushomes/${id}`,
    DELETE_FORM_BY_UUID: (id: string | number) => `/api/thejushomes/${id}`,
    GET_FORM_BY_ID: (id: string | number) => `/api/thejushomes/${id}`,
    GET_STATS: "/api/thejushomes/stats",
  },

  AUTHENTICATION: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    FORGOT_PASSWORD: "/api/auth/forgot-password",
    RESET_PASSWORD: "/api/auth/reset-password",
    PROFILE: "/api/auth/profile",
    CHANGE_PASSWORD: "/api/auth/change-password",
  },
} as const;

export type ApiUrls = typeof API_URLS;



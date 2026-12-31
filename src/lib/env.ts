const url = (v: string | undefined, porDefecto: string) => (v || porDefecto).replace(/\/+$/, '');

export const env = {
  API_URL: url(import.meta.env.VITE_API_URL, 'http://localhost:3000'),
  ADMIN_URL: url(import.meta.env.VITE_ADMIN_URL, 'http://localhost:5174'),
  GOOGLE_CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined,
  VAPID_KEY: import.meta.env.VITE_VAPID_KEY as string | undefined,
};

export const CONTACTO = 'cortatebienapp@gmail.com';
export const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.cortate_bien_app';

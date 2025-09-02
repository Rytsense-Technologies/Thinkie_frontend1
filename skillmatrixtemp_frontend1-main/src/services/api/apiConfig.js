import Axios from 'axios';
import { AppUrl } from '../../constants/apiUrlConstants';
import i18next from 'i18next';
import { getAccessToken, removeLocalStorage } from '../../hooks/useLocalStorage';
import Swal from 'sweetalert2';

let isSessionExpiredAlertShown = false;
const basePath = import.meta.env.VITE_BASE_PATH || '/';

const axiosInstance = Axios.create({
  baseURL: AppUrl.baseUrl,
  timeout: 2 * 60 * 1000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.response.use(async (response) => {
  if (response?.data?.status == '401' && !isSessionExpiredAlertShown) {
    isSessionExpiredAlertShown = true;
    Swal.fire({
      title: 'Session Expired',
      text: 'Your session has expired. Please log in again.',
      icon: 'error',

      confirmButtonText: 'Continue',
      timer: 10000, // Auto-close after 5 seconds
      timerProgressBar: true, // Show progress bar
      willClose: () => {
        Swal.close();
      },
    }).finally(() => {
      removeLocalStorage('accessKey');
      removeLocalStorage('userType');
      window.location.href = basePath;
    });
  }
  return response;
});
axiosInstance.interceptors.request.use(
  (config) => {
    const language = i18next.language || 'en';
    config.headers['Accept-Language'] = language;
    config.headers[AppUrl.apiTokenHeaders] = getAccessToken();
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default axiosInstance;

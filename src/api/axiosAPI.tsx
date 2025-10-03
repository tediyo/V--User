import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosRequestConfig,
} from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {clearAll} from '../utils/asyncStorage';

// Create an axios instance
const api = axios.create({
  baseURL: 'https://bingetride.bingetgroup.com',
  timeout: 10000,
  
});

// Request interceptor to add Authorization header
api.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ): Promise<InternalAxiosRequestConfig> => {
    const token = await AsyncStorage.getItem('authToken'); // Fetch token from AsyncStorage
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`; // Set the Authorization header with token
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

// Response Interceptor to handle errors and retry logic
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data; // Assuming only the data is needed from the response
  },
  async (error: AxiosError) => {
    if (error.response) {
      const {status, data} = error.response;
      console.error(`API Error: ${status}`, data);

      // Handle token expiration or invalid token
      if (status === 401 || (data && (data as any).responseCode === -6103)) {
        console.error(
          'Authorization token invalid or expired - attempting token refresh',
        );

        // Call refreshToken function to handle token refresh
        const newToken = await refreshToken();

        if (newToken && error.config) {
          // Retry the original request with new token
          const originalRequest: InternalAxiosRequestConfig = error.config;
          if (originalRequest && originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }
          return api(originalRequest);
        } else {
          console.error('Token refresh failed, redirecting to login');
          navigateToLogin();
          return Promise.reject({status, data});
        }
      } else if (status === 500) {
        console.error('Server error - please try again later');
        return Promise.reject({status, data});
      }
      return Promise.reject({status, data});
    } else if (error.request) {
      console.error('Network error - no response received');
      return Promise.reject({
        message: 'Network error - please check your connectionii',
      });
    } else {
      console.error('Error in request setup', error.message);
      return Promise.reject({message: error.message});
    }
  },
);

const refreshToken = async (): Promise<string | null> => {
  try {
    const refreshToken = await AsyncStorage.getItem('refreshToken');
    if (!refreshToken) {
      console.error('No refresh token available');
      return null;
    }

    const response = await axios.post(
      'https://bingetride.bingetgroup.com/auth/refresh-token',
      {refreshToken},
    );

    if (response && response.data) {
      const newToken: string = response.data.token;
      await AsyncStorage.setItem('authToken', newToken);
      return newToken;
    } else {
      console.error('Failed to refresh token');
      return null;
    }
  } catch (error) {
    console.error('Error refreshing token:', error);
    return null;
  }
};

const navigateToLogin = async () => {
  try {
    // Clear authToken and all from AsyncStorage
    await AsyncStorage.removeItem('authToken');
    await clearAll();

    // Reset navigation stack and navigate to Login
    const navigation = useNavigation();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'SignIn'}],
      }),
    );
  } catch (error) {
    console.error('Error navigating to login:', error);
  }
};

export default api;

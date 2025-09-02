import axiosInstance from './apiConfig';

const warningResponse = {
  status: '0',
  message: 'Please Try again later.',
};

const handleResponse = (response) => {
  if (response.status === 200) {
    if (response.data && Object.keys(response.data).length !== 0) {
      return response.data;
    }
    return warningResponse;
  }
  return warningResponse;
};

const handleError = (error, method) => {
  console.error(`Error ${method} data:`, error);
  throw error;
};

export const getData = async (url, config) => {
  try {
    const response = await axiosInstance.get(url, config);
    return handleResponse(response);
  } catch (error) {
    handleError(error, 'fetching');
  }
};

export const postData = async (url, data, config) => {
  try {
    const response = await axiosInstance.post(url, data, config);
    return handleResponse(response);
  } catch (error) {
    handleError(error, 'posting');
  }
};

export const putData = async (url, data, config) => {
  try {
    const response = await axiosInstance.put(url, data, config);
    return handleResponse(response);
  } catch (error) {
    handleError(error, 'updating');
  }
};

export const deleteData = async (url, config) => {
  try {
    const response = await axiosInstance.delete(url, config);
    return handleResponse(response);
  } catch (error) {
    handleError(error, 'deleting');
  }
};

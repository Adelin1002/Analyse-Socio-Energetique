import axiosInstance from '../services/axiosInstance';

// --- Countries ---
export const getCountries = () => axiosInstance.get('/countries/');
export const createCountry = (data) => axiosInstance.post('/countries/', data);
export const updateCountry = (id, data) => axiosInstance.put(`/countries/${id}/`, data);
export const deleteCountry = (id) => axiosInstance.delete(`/countries/${id}/`);

// --- Indicators ---
export const getIndicators = () => axiosInstance.get('/indicators/');
export const createIndicator = (data) => axiosInstance.post('/indicators/', data);

// --- Cluster Results ---
export const getClusterResults = () => axiosInstance.get('/cluster-results/');
export const createClusterResult = (data) => axiosInstance.post('/cluster-results/', data);

// --- Country Clusters ---
export const getCountryClusters = () => axiosInstance.get('/country-clusters/');
export const createCountryCluster = (data) => axiosInstance.post('/country-clusters/', data);

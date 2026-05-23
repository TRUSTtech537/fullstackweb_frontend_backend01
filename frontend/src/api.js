/*
  Axios API configuration
*/

import axios from 'axios';

// Create API object
const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Automatically attach token
API.interceptors.request.use((req) => {

  const token = localStorage.getItem('token');

  if (token) {
    req.headers.authorization = token;
  }

  return req;

});

export default API;
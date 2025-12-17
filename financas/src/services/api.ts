import axios, { AxiosInstance } from 'axios';

// Use a variável de ambiente ou padrão localhost para desenvolvimento
const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3333';

const api: AxiosInstance = axios.create({
  baseURL,
});

// Interceptor para log de requisições
api.interceptors.request.use(
  (config) => {
    console.log(`🌐 [${config.method?.toUpperCase()}] ${config.url}`);
    console.log('📌 Headers:', config.headers);
    return config;
  },
  (error) => {
    console.error('❌ Erro na requisição:', error);
    return Promise.reject(error);
  }
);

// Interceptor para log de respostas
api.interceptors.response.use(
  (response) => {
    console.log(`✅ Resposta ${response.status}:`, response.data);
    return response;
  },
  (error) => {
    console.error(`❌ Erro na resposta:`, error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export default api;
// Configuration for different environments
const config = {
  development: {
    apiBaseUrl: 'http://localhost:5000/api',
    uploadsUrl: 'http://localhost:5000/uploads'
  },
  production: {
    // For production, you'll need to update these URLs to your actual backend
    apiBaseUrl: 'https://your-backend-url.com/api',
    uploadsUrl: 'https://your-backend-url.com/uploads'
  }
};

// Detect environment
const isDevelopment = import.meta.env.DEV;
const currentConfig = config[isDevelopment ? 'development' : 'production'];

export default currentConfig;

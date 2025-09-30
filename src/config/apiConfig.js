// API Configuration for Autoppia Chat Frontend
// This file contains the API endpoints configuration

const API_CONFIG = {
  // For development - pointing to https://chat-api.autoppia.com
  AUTOPPIA_BACKEND_URL: 'https://api.autoppia.com',
  AUTOPPIA_DASHBOARD_URL: 'https://app.autoppia.com', 
  AUTOPPIA_COWORKER_URL: 'https://chat-api.autoppia.com',
  
  // WebSocket URL (automatically constructed)
  WEBSOCKET_URL: 'wss://chat-api.autoppia.com/ws/chat/',
};

export default API_CONFIG;

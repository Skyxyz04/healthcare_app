/* =============================================
   ANUGERAH SEHAT - MAIN APPLICATION
   Premium Healthcare Application
   ============================================= */

import './styles/design-system.css';
import { Router } from './router.js';
import { mockData } from './data/mockData.js';

// Initialize app
const app = document.querySelector('#app');

// Store for app state
window.appState = {
  user: null,
  isAuthenticated: false,
  currentPage: 'welcome',
  selectedDoctor: null,
  consultation: null,
  mockData: mockData
};

// Initialize router
const router = new Router(app);

// Make router globally accessible
window.router = router;

// Start app
document.addEventListener('DOMContentLoaded', () => {
  router.init();
});

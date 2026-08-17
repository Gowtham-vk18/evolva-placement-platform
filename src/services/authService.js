// Simulated authentication service provider (UI mock backend)
const DELAY = 1000;

export const authService = {
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simple mock check
        if (email && password) {
          const user = {
            id: 'user_101',
            email: email,
            name: email.split('@')[0],
            role: 'student',
          };
          localStorage.setItem('evolva_user', JSON.stringify(user));
          localStorage.setItem('evolva_token', 'mock_jwt_token_xyz_123');
          resolve(user);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, DELAY);
    });
  },

  register: async (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = {
          id: 'user_' + Math.random().toString(36).substr(2, 9),
          ...userData,
        };
        // Omit password from saved context
        delete user.password;
        delete user.confirmPassword;
        
        localStorage.setItem('evolva_user', JSON.stringify(user));
        localStorage.setItem('evolva_token', 'mock_jwt_token_xyz_123');
        resolve(user);
      }, DELAY);
    });
  },

  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem('evolva_user');
        localStorage.removeItem('evolva_token');
        resolve(true);
      }, 500);
    });
  },

  getCurrentUser: () => {
    try {
      const user = localStorage.getItem('evolva_user');
      return user ? JSON.parse(user) : null;
    } catch (e) {
      return null;
    }
  },

  isAuthenticated: () => {
    return localStorage.getItem('evolva_token') !== null;
  }
};

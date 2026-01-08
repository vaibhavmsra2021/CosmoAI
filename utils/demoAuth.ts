// Demo mode for testing authentication without backend
export const DEMO_MODE = true; // Set to false when backend is ready

export const createDemoUser = (name: string, email: string) => ({
  id: '',
  email,
  name,
  created_at: new Date().toISOString(),
});

export const createDemoToken = () => 'demo-token-' + Math.random().toString(36).substr(2, 9);

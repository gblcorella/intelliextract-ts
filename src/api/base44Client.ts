// Stub client — Base44 removed. Replace individual methods as needed.
export const base44 = {
  auth: {
    me: async () => ({ full_name: 'Local User', email: 'local@localhost', role: 'admin' }),
    logout: () => {},
    redirectToLogin: () => {},
  },
  integrations: {
    Core: {
      InvokeLLM: async () => { throw new Error('LLM not configured'); },
    },
  },
  appLogs: {
    logUserInApp: async () => {},
  },
};

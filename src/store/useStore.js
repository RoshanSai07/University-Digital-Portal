import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MOCK_CREDENTIALS } from '../mock/mockData';

const useStore = create(
  persist(
    (set) => ({
      user: {
        role:       'guest',
        id:         null,
        name:       null,
        email:      null,
        isLoggedIn: false,
      },

      // UI State
      isSidebarOpen: true,
      activeRole:    null,   // role selected on landing page before login

  // ── Actions ──────────────────────────────────────────────────────────────

  // Set the role chosen on the landing page (before credentials are entered)
  setRole: (role) => set({ activeRole: role }),

  // Validate credentials and log in
  login: (role, id, password) => {
    // If called without credentials (e.g. demo shortcut), find first match for role
    const match = (id && password)
      ? MOCK_CREDENTIALS.find(c => c.role === role && c.id === id && c.password === password)
      : MOCK_CREDENTIALS.find(c => c.role === role);

    if (!match) return false;

    set({
      user: {
        role:       match.role,
        id:         match.id,
        name:       match.name,
        email:      match.id.includes('@') ? match.id : `${match.id.toLowerCase()}@pain.edu.in`,
        isLoggedIn: true,
      },
      activeRole: match.role,
    });
    return true;
  },

  // Log out and reset
  logout: () => set({
    user: { role: 'guest', id: null, name: null, email: null, isLoggedIn: false },
    activeRole: null,
  }),

  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    }),
    {
      name: 'pain-university-session',
    }
  )
);

export default useStore;

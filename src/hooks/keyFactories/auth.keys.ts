export const authKeys = {
    all: ['auth'] as const,
    currentUser: () => [...authKeys.all, 'current-user'] as const,
    isAuthenticated: () => [...authKeys.all, 'is-authenticated'] as const,
    token: () => [...authKeys.all, 'token'] as const,
    storedUser: () => [...authKeys.all, 'stored-user'] as const,
};

export default authKeys;
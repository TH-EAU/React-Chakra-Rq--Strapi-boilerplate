import type { User } from '@/models/User';
import { apiClient } from './auth.middleware';


// Types de payload et reponse
export interface RegisterData {
    username: string;
    email: string;
    password: string;
}

export interface LoginData {
    identifier: string; // email ou username
    password: string;
}

export interface AuthResponse {
    jwt: string;
    user: User;
}

export interface ForgotPasswordData {
    email: string;
}

export interface ResetPasswordData {
    code: string;
    password: string;
    passwordConfirmation: string;
}

export interface ChangePasswordData {
    currentPassword: string;
    password: string;
    passwordConfirmation: string;
}

export const authService = {
    register: async (data: RegisterData): Promise<AuthResponse> => {
        const response = await apiClient.post<AuthResponse>('/auth/local/register', data);
        if (response.data.jwt) {
            localStorage.setItem('token', response.data.jwt);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    login: async (data: LoginData): Promise<AuthResponse> => {
        const response = await apiClient.post<AuthResponse>('/auth/local', data);
        if (response.data.jwt) {
            localStorage.setItem('token', response.data.jwt);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    logout: (): void => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    getCurrentUser: async (): Promise<User> => {
        const response = await apiClient.get<User>('/users/me');
        localStorage.setItem('user', JSON.stringify(response.data));
        return response.data;
    },

    forgotPassword: async (data: ForgotPasswordData): Promise<{ ok: boolean }> => {
        const response = await apiClient.post<{ ok: boolean }>('/auth/forgot-password', data);
        return response.data;
    },

    resetPassword: async (data: ResetPasswordData): Promise<AuthResponse> => {
        const response = await apiClient.post<AuthResponse>('/auth/reset-password', data);
        if (response.data.jwt) {
            localStorage.setItem('token', response.data.jwt);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    changePassword: async (data: ChangePasswordData): Promise<AuthResponse> => {
        const response = await apiClient.post<AuthResponse>('/auth/change-password', data);
        if (response.data.jwt) {
            localStorage.setItem('token', response.data.jwt);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    isAuthenticated: (): boolean => {
        const token = localStorage.getItem('token');
        return !!token;
    },

    getToken: (): string | null => {
        return localStorage.getItem('token');
    },

    getStoredUser: (): User | null => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    sendEmailConfirmation: async (email: string): Promise<{ email: string; sent: boolean }> => {
        const response = await apiClient.post<{ email: string; sent: boolean }>(
            '/auth/send-email-confirmation',
            { email }
        );
        return response.data;
    },
};

export default authService;
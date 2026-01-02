import { authService, type AuthResponse, type ChangePasswordData, type ForgotPasswordData, type LoginData, type RegisterData, type ResetPasswordData } from "@/services/auth.service";
import { useMutation, useQueryClient, type UseMutationOptions } from "@tanstack/react-query";
import authKeys from "../keyFactories/auth.keys";
import type { AxiosError } from "axios";

export const useRegister = (
    options?: UseMutationOptions<AuthResponse, AxiosError, RegisterData>
) => {
    const queryClient = useQueryClient();

    return useMutation<AuthResponse, AxiosError, RegisterData>({
        mutationFn: (data: RegisterData) => authService.register(data),
        onSuccess: (data) => {
            queryClient.setQueryData(authKeys.currentUser(), data.user);
            queryClient.setQueryData(authKeys.isAuthenticated(), true);
            queryClient.setQueryData(authKeys.token(), data.jwt);
        },
        ...options,
    });
};


export const useLogin = (
    options?: UseMutationOptions<AuthResponse, AxiosError, LoginData>
) => {
    const queryClient = useQueryClient();

    return useMutation<AuthResponse, AxiosError, LoginData>({
        mutationFn: (data: LoginData) => authService.login(data),
        onSuccess: (data) => {
            queryClient.setQueryData(authKeys.currentUser(), data.user);
            queryClient.setQueryData(authKeys.isAuthenticated(), true);
            queryClient.setQueryData(authKeys.token(), data.jwt);
        },
        ...options,
    });
};


export const useLogout = (
    options?: UseMutationOptions<void, Error, void>
) => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, void>({
        mutationFn: () => {
            authService.logout();
            return Promise.resolve();
        },
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: authKeys.all });
            queryClient.setQueryData(authKeys.isAuthenticated(), false);
            queryClient.setQueryData(authKeys.token(), null);
            queryClient.setQueryData(authKeys.currentUser(), null);
        },
        ...options,
    });
};


export const useForgotPassword = (
    options?: UseMutationOptions<{ ok: boolean }, AxiosError, ForgotPasswordData>
) => {
    return useMutation<{ ok: boolean }, AxiosError, ForgotPasswordData>({
        mutationFn: (data: ForgotPasswordData) => authService.forgotPassword(data),
        ...options,
    });
};


export const useResetPassword = (
    options?: UseMutationOptions<AuthResponse, AxiosError, ResetPasswordData>
) => {
    const queryClient = useQueryClient();

    return useMutation<AuthResponse, AxiosError, ResetPasswordData>({
        mutationFn: (data: ResetPasswordData) => authService.resetPassword(data),
        onSuccess: (data) => {
            queryClient.setQueryData(authKeys.currentUser(), data.user);
            queryClient.setQueryData(authKeys.isAuthenticated(), true);
            queryClient.setQueryData(authKeys.token(), data.jwt);
        },
        ...options,
    });
};


export const useChangePassword = (
    options?: UseMutationOptions<AuthResponse, AxiosError, ChangePasswordData>
) => {
    const queryClient = useQueryClient();

    return useMutation<AuthResponse, AxiosError, ChangePasswordData>({
        mutationFn: (data: ChangePasswordData) => authService.changePassword(data),
        onSuccess: (data) => {
            // Mise à jour du token et des données utilisateur
            queryClient.setQueryData(authKeys.currentUser(), data.user);
            queryClient.setQueryData(authKeys.token(), data.jwt);
        },
        ...options,
    });
};


export const useSendEmailConfirmation = (
    options?: UseMutationOptions<{ email: string; sent: boolean }, AxiosError, string>
) => {
    return useMutation<{ email: string; sent: boolean }, AxiosError, string>({
        mutationFn: (email: string) => authService.sendEmailConfirmation(email),
        ...options,
    });
};
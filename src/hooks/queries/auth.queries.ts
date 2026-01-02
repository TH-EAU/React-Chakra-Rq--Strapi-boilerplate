import type { User } from "@/models/User";
import { authService } from "@/services/auth.service";
import { QueryClient, useQuery, type UseQueryOptions } from "@tanstack/react-query";
import authKeys from "@/hooks/keyFactories/auth.keys";
import type { AxiosError } from "axios";

export const useCurrentUser = (
    options?: Omit<UseQueryOptions<User, AxiosError>, 'queryKey' | 'queryFn'>
) => {
    return useQuery<User, AxiosError>({
        queryKey: authKeys.currentUser(),
        queryFn: () => authService.getCurrentUser(),
        enabled: authService.isAuthenticated(),
        staleTime: 5 * 60 * 1000,
        retry: false,
        ...options,
    });
};


export const useIsAuthenticated = (
    options?: Omit<UseQueryOptions<boolean, never>, 'queryKey' | 'queryFn'>
) => {
    return useQuery<boolean, never>({
        queryKey: authKeys.isAuthenticated(),
        queryFn: () => authService.isAuthenticated(),
        staleTime: Infinity, // Ne devient jamais stale
        gcTime: Infinity, // Ne supprime jamais du cache
        ...options,
    });
};


export const useAuthToken = (
    options?: Omit<UseQueryOptions<string | null, never>, 'queryKey' | 'queryFn'>
) => {
    return useQuery<string | null, never>({
        queryKey: authKeys.token(),
        queryFn: () => authService.getToken(),
        staleTime: Infinity,
        gcTime: Infinity,
        ...options,
    });
};


export const useStoredUser = (
    options?: Omit<UseQueryOptions<User | null, never>, 'queryKey' | 'queryFn'>
) => {
    return useQuery<User | null, never>({
        queryKey: authKeys.storedUser(),
        queryFn: () => authService.getStoredUser(),
        staleTime: Infinity,
        gcTime: Infinity,
        ...options,
    });
};


export const useAuth = () => {
    const { data: isAuthenticated, isLoading: isCheckingAuth } = useIsAuthenticated();
    const { data: user, isLoading: isLoadingUser, error, refetch } = useCurrentUser({
        enabled: !!isAuthenticated,
    });
    const { data: token } = useAuthToken();

    return {
        user,
        token,
        isAuthenticated: !!isAuthenticated,
        isLoading: isCheckingAuth || isLoadingUser,
        error,
        refetch,
    };
};


export const prefetchAuthData = async (queryClient: QueryClient) => {
    const isAuthenticated = authService.isAuthenticated();

    // Définir l'état d'authentification
    queryClient.setQueryData(authKeys.isAuthenticated(), isAuthenticated);

    if (isAuthenticated) {
        const token = authService.getToken();
        const storedUser = authService.getStoredUser();

        // Définir le token et l'utilisateur stocké
        queryClient.setQueryData(authKeys.token(), token);
        queryClient.setQueryData(authKeys.storedUser(), storedUser);

        // Pré-charger l'utilisateur actuel depuis l'API
        try {
            await queryClient.prefetchQuery({
                queryKey: authKeys.currentUser(),
                queryFn: () => authService.getCurrentUser(),
                staleTime: 5 * 60 * 1000,
            });
        } catch (error) {
            // Si le token est invalide, nettoyer l'authentification
            authService.logout();
            queryClient.setQueryData(authKeys.isAuthenticated(), false);
            queryClient.setQueryData(authKeys.token(), null);
            queryClient.setQueryData(authKeys.currentUser(), null);
        }
    }
};


export const useValidateAuth = () => {
    const { data: user, isLoading, error } = useCurrentUser({
        retry: false,
        refetchOnWindowFocus: false,
    });

    return {
        isValid: !!user && !error,
        isValidating: isLoading,
        error,
    };
};
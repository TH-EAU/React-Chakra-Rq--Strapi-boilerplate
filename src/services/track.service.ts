// track.service.ts

import type { Track } from '@/models/Track';
import { apiClient } from './auth.middleware';
import type { User } from '@/models/User';
import type { Media } from '@/models/Media';


// Types de réponse Strapi v5
export interface StrapiResponse<T> {
    data: T;
    meta: Record<string, unknown>;
}

export interface StrapiCollectionResponse<T> {
    data: T[];
    meta: {
        pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
        };
    };
}

export interface CreateTrackData {
    name: string;
    url: string;
    creator?: number; // ID de l'utilisateur (optionnel si on utilise l'utilisateur connecté)
    content?: number; // ID du media uploadé
}

export interface UpdateTrackData {
    name?: string;
    url?: string;
    creator?: number;
    content?: number;
}

export interface TrackFilters {
    name?: string;
    creatorId?: number;
    page?: number;
    pageSize?: number;
    sort?: string[];
}

// Service de gestion des tracks
export const trackService = {
    // Récupérer tous les tracks avec filtres et pagination
    getTracks: async (filters?: TrackFilters): Promise<{ tracks: Track[]; meta: StrapiCollectionResponse<Track>['meta'] }> => {
        const params: Record<string, unknown> = {
            populate: {
                creator: {
                    fields: ['id', 'documentId', 'username', 'email'],
                },
                content: {
                    fields: ['id', 'documentId', 'name', 'url', 'alternativeText', 'width', 'height', 'formats', 'mime'],
                },
            },
            pagination: {
                page: filters?.page || 1,
                pageSize: filters?.pageSize || 25,
            },
        };

        // Filtres
        const filterConditions: Record<string, unknown> = {};

        if (filters?.name) {
            filterConditions.name = {
                $containsi: filters.name,
            };
        }

        if (filters?.creatorId) {
            filterConditions.creator = {
                id: {
                    $eq: filters.creatorId,
                },
            };
        }

        if (Object.keys(filterConditions).length > 0) {
            params.filters = filterConditions;
        }

        // Tri
        if (filters?.sort && filters.sort.length > 0) {
            params.sort = filters.sort;
        } else {
            params.sort = ['createdAt:desc'];
        }

        const response = await apiClient.get<StrapiCollectionResponse<Track>>('/tracks', { params });

        return {
            tracks: response.data.data,
            meta: response.data.meta,
        };
    },

    // Récupérer un track par ID
    getTrackById: async (id: number): Promise<Track> => {
        const response = await apiClient.get<StrapiResponse<Track>>(`/tracks/${id}`, {
            params: {
                populate: {
                    creator: {
                        fields: ['id', 'documentId', 'username', 'email'],
                    },
                    content: {
                        fields: ['id', 'documentId', 'name', 'url', 'alternativeText', 'width', 'height', 'formats', 'mime'],
                    },
                },
            },
        });
        return response.data.data;
    },

    // Récupérer un track par documentId
    getTrackByDocumentId: async (documentId: string): Promise<Track> => {
        const response = await apiClient.get<StrapiResponse<Track>>(`/tracks/${documentId}`, {
            params: {
                populate: {
                    creator: {
                        fields: ['id', 'documentId', 'username', 'email'],
                    },
                    content: {
                        fields: ['id', 'documentId', 'name', 'url', 'alternativeText', 'width', 'height', 'formats', 'mime'],
                    },
                },
            },
        });
        return response.data.data;
    },

    // Créer un nouveau track
    createTrack: async (data: CreateTrackData): Promise<Track> => {
        const response = await apiClient.post<StrapiResponse<Track>>('/tracks', {
            data,
        });
        return response.data.data;
    },

    // Mettre à jour un track
    updateTrack: async (id: number, data: UpdateTrackData): Promise<Track> => {
        const response = await apiClient.put<StrapiResponse<Track>>(`/tracks/${id}`, {
            data,
        });
        return response.data.data;
    },

    // Mettre à jour un track par documentId
    updateTrackByDocumentId: async (documentId: string, data: UpdateTrackData): Promise<Track> => {
        const response = await apiClient.put<StrapiResponse<Track>>(`/tracks/${documentId}`, {
            data,
        });
        return response.data.data;
    },

    // Supprimer un track
    deleteTrack: async (id: number): Promise<void> => {
        await apiClient.delete(`/tracks/${id}`);
    },

    // Supprimer un track par documentId
    deleteTrackByDocumentId: async (documentId: string): Promise<void> => {
        await apiClient.delete(`/tracks/${documentId}`);
    },

    // Récupérer les tracks d'un créateur spécifique
    getTracksByCreator: async (creatorId: number, filters?: Omit<TrackFilters, 'creatorId'>): Promise<{ tracks: Track[]; meta: StrapiCollectionResponse<Track>['meta'] }> => {
        return trackService.getTracks({ ...filters, creatorId });
    },

    // Récupérer les tracks de l'utilisateur connecté
    getMyTracks: async (filters?: Omit<TrackFilters, 'creatorId'>): Promise<{ tracks: Track[]; meta: StrapiCollectionResponse<Track>['meta'] }> => {
        const response = await apiClient.get<{ id: number }>('/users/me');
        const userId = response.data.id;
        return trackService.getTracks({ ...filters, creatorId: userId });
    },

    // Uploader un fichier media pour le content
    uploadMedia: async (file: File): Promise<Media> => {
        const formData = new FormData();
        formData.append('files', file);

        const response = await apiClient.post<Media[]>('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        return response.data[0];
    },

    // Récupérer un utilisateur par ID (pour le créateur)
    getUserById: async (id: number): Promise<User> => {
        const response = await apiClient.get<User>(`/users/${id}`);
        return response.data;
    },
};

export default trackService;
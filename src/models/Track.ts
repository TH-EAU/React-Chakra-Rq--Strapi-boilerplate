import type { Media } from "./Media";
import type { User } from "./User";

export interface Track {
    id: number;
    documentId: string;
    name: string;
    url: string;
    creator: User | null;
    content: Media | null;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    locale: string | null;
}
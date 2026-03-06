import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ChannelInfo {
    name: string;
    description: string;
    youtubeUrl: string;
}
export interface Song {
    title: string;
    youtubeId: string;
    category: Category;
}
export enum Category {
    edit = "edit",
    marathi = "marathi",
    devotional = "devotional"
}
export interface backendInterface {
    addSong(title: string, youtubeId: string, category: string): Promise<void>;
    getAllSongs(): Promise<Array<Song>>;
    getChannelInfo(): Promise<ChannelInfo>;
    getSongsByCategory(category: string): Promise<Array<Song>>;
}

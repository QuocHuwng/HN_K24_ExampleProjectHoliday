import API from "./api";

export const historyService = {
    getHistory: () => API.get("/user/history"),

    // Method mới
    getStoryHistory: (storyId) =>
        API.get(`/user/stories/${storyId}/history`)
};
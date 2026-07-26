import apiClient from "./apiClient.ts";

export const login = async (loginRequest) => {
    const response = await apiClient.post("/auth/login", loginRequest);
    return response.data;
};
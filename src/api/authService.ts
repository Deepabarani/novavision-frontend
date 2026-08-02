import apiClient from "./apiClient.ts";
import type {LoginRequest, LoginResponse} from "../type/auth.ts";

export const login = async (loginRequest: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>("/auth/login", loginRequest);
    return response.data;
};
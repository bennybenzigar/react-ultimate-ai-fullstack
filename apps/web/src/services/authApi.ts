// register 

import type { AuthResponse, LoginCredentials, MeResponse, RegisterCredentials } from "../features/auth/auth.types";
import { apiClient } from "./apiClient";

export async function registerApi(credentials:RegisterCredentials){

    const response = await apiClient.post<AuthResponse>(
        "/auth/register",
        credentials
        
    )

    return response.data.data.user;
}

// login

export async function loginApi(
    credentials:LoginCredentials
){
    const response = await apiClient.post<AuthResponse>("/auth/login",credentials)

     return response.data.data.user;
}

// current user

export async function getCurrentUserApi(){
     const response = await apiClient.get<MeResponse>("/auth/me")
     return response.data.data.user
}


export async function logout(){
 await apiClient.post("/auth/logout")

}
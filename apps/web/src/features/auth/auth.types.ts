export type UserRole= |"ADMIN"| "MANAGER"| "USER";

export interface AuthUser{
    id:string,
    name:string,
    email:string,
    role:UserRole,
    isEmailVerified:boolean;
    createdAt:string
}


export interface LoginCredentials{
    email:string,
    password:string
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
}

export interface MeResponse{
    success:boolean;
    data:{
        user:AuthUser
    }
}
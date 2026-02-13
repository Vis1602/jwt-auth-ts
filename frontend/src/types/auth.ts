export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshResponse {
  accessToken: string;
}

export interface ProfileUser {
  userId: string;
  iat?: number;
  exp?: number;
}

export interface ProfileResponse {
  message: string;
  user: ProfileUser;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

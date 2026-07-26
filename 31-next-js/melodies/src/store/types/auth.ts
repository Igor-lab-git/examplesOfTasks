export type TStatusLoginResponse = 400 | 401 | 403 | 404 | 409 | 429 | 500 | 502 | 503;

export interface ILoginCredentials {
    login: string;
    password: string;
    rememberMe: boolean
};

export interface ILoginResponse  {
    accessToken: string;
    refreshToken: string;
};

export interface IErrorLoginResponse  {
    data: IdataError;
    status: TStatusLoginResponse;
};

export interface IdataError {
    error: string;
    message: string;
    statusCode: TStatusLoginResponse;
}


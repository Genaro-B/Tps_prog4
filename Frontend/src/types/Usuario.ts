export interface Usuario {
  id: number;
  username: string;
  rol: 'ADMIN' | 'CONSULTA';
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  username: string;
  rol: 'ADMIN' | 'CONSULTA';
}

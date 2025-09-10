export class LoginDto {
  username: string;
  password: string;
}

export class LoginResponseDto {
  success: boolean;
  message?: string;
  token?: string;
}

export class User {
  username: string;
  password: string;
}
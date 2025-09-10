import { LoginResponseDto } from '../models/auth.model';

export class AuthView {
  static formatLoginResponse(response: LoginResponseDto): LoginResponseDto {
    return {
      ...response,
    };
  }
}
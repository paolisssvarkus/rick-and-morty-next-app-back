import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { CharacterApiResponse } from '../models/character.model';

@Injectable()
export class CharactersService {
  constructor(private readonly httpService: HttpService) {}

  async getCharacters(): Promise<CharacterApiResponse> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<CharacterApiResponse>('https://rickandmortyapi.com/api/character')
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch characters from external API',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
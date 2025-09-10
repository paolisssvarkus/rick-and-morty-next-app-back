import { Controller, Get } from '@nestjs/common';
import { CharactersService } from '../services/characters.service';
import { CharacterApiResponse } from '../models/character.model';

@Controller('characters')
export class CharactersController {
  constructor(private readonly charactersService: CharactersService) {}

  @Get()
  async getCharacters(): Promise<CharacterApiResponse> {
    return this.charactersService.getCharacters();
  }
}
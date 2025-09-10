import { CharacterApiResponse, Character } from '../models/character.model';

export class CharactersView {
  static formatCharactersResponse(response: CharacterApiResponse): CharacterApiResponse {
    return {
      info: response.info,
      results: response.results.map(character => this.formatCharacter(character))
    };
  }

  private static formatCharacter(character: Character): Character {
    return {
      ...character
    };
  }
}


import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AuthController } from './controllers/auth.controller';
import { CharactersController } from './controllers/characters.controller';
import { AuthService } from './services/auth.service';
import { CharactersService } from './services/characters.service';

@Module({
  imports: [HttpModule],
  controllers: [AuthController, CharactersController],
  providers: [AuthService, CharactersService],
})
export class AppModule {}

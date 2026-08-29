import { IsNotEmpty, IsString, Matches } from 'class-validator';
import {
  LOGIN_CHARACTERS,
  LOGIN_HAS_LETTER,
  PASSWORD_CHARACTERS,
} from '@shared/validation/credentials';

export class AuthorizationDto {
  @IsString()
  @IsNotEmpty({ message: 'Login is required' })
  @Matches(LOGIN_CHARACTERS, {
    message: 'Login can only contain English letters and numbers',
  })
  @Matches(LOGIN_HAS_LETTER, {
    message: 'Login must contain letters',
  })
  declare login: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  @Matches(PASSWORD_CHARACTERS, {
    message:
      'Password can only contain English letters, numbers and special characters',
  })
  declare password: string;
}

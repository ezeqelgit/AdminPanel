import { IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';
import {
  LOGIN_CHARACTERS,
  LOGIN_HAS_LETTER,
  PASSWORD_CHARACTERS,
  PASSWORD_HAS_DIGIT,
  PASSWORD_HAS_LOWERCASE,
  PASSWORD_HAS_SPECIAL,
  PASSWORD_HAS_UPPERCASE,
} from '@shared/validation/credentials';

export class RegistrationDto {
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
  @IsNotEmpty({ message: 'Username is required' })
  @MinLength(3, { message: 'Username must be at least 3 characters long' })
  declare username: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  @Matches(PASSWORD_CHARACTERS, {
    message:
      'Password can only contain English letters, numbers and special characters',
  })
  @Matches(PASSWORD_HAS_UPPERCASE, {
    message: 'Password must contain an uppercase letter',
  })
  @Matches(PASSWORD_HAS_LOWERCASE, {
    message: 'Password must contain a lowercase letter',
  })
  @Matches(PASSWORD_HAS_DIGIT, {
    message: 'Password must contain a number',
  })
  @Matches(PASSWORD_HAS_SPECIAL, {
    message: 'Password must contain a special character',
  })
  declare password: string;

  @IsString()
  @IsNotEmpty({ message: 'Confirm password is required' })
  declare confirmPassword: string;
}

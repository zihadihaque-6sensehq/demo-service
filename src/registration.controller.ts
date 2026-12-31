import { Body, Controller, Post, HttpException, HttpStatus, Logger } from '@nestjs/common';

interface RegistrationRequestBody {
  email?: string;
  password?: string;
  passwordConfirmation?: string;
}

// Email validation regex (quite permissive, but covers most common use cases)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

@Controller('registration')
export class RegistrationController {
  private readonly logger = new Logger(RegistrationController.name);

  @Post()
  async register(@Body() body: RegistrationRequestBody) {
    // 1. Email is required and must be valid
    if (!body.email || typeof body.email !== 'string' || !EMAIL_REGEX.test(body.email.trim())) {
      this.logger.warn('Registration failed: valid email is required');
      throw new HttpException(
        { error: 'valid email is required' },
        HttpStatus.BAD_REQUEST,
      );
    }

    // 2. Password is required
    if (!body.password || typeof body.password !== 'string') {
      this.logger.warn('Registration failed: password is required');
      throw new HttpException(
        { error: 'password is required' },
        HttpStatus.BAD_REQUEST,
      );
    }

    // 3. Password confirmation is required
    if (!body.passwordConfirmation || typeof body.passwordConfirmation !== 'string') {
      this.logger.warn('Registration failed: password confirmation is required');
      throw new HttpException(
        { error: 'password confirmation is required' },
        HttpStatus.BAD_REQUEST,
      );
    }

    // 4. Password and confirmation must match
    if (body.password !== body.passwordConfirmation) {
      this.logger.warn('Registration failed: passwords must match');
      throw new HttpException(
        { error: 'passwords must match' },
        HttpStatus.BAD_REQUEST,
      );
    }

    // No persistence - demo scenario
    this.logger.log('Registration accepted (demo, not persisted) for email=' + body.email);
    return { message: 'registration successful' };
  }
}

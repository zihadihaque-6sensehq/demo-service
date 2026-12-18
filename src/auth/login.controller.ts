import { Body, Controller, Post } from '@nestjs/common';
import { UserAuthService } from './user-auth.service';

class LoginDto {
  email: string;
  password: string;
}

@Controller('auth/login')
export class LoginController {
  constructor(private readonly authService: UserAuthService) {}

  @Post()
  async login(@Body() body: LoginDto) {
    // Always return the same error for failure
    const res = await this.authService.authenticate(body.email, body.password);
    if ('error' in res) {
      return { success: false, message: 'Login failed' };
    }
    // In a real-world scenario, a session/token would be issued here
    return { success: true, userId: res.user.id };
  }
}

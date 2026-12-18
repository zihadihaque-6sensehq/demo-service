import { Body, Controller, Post } from '@nestjs/common';
import { UserAuthService } from './user-auth.service';

class SignupDto {
  email: string;
  password: string;
}

@Controller('auth/signup')
export class SignupController {
  constructor(private readonly authService: UserAuthService) {}

  @Post()
  async signup(@Body() body: SignupDto) {
    const res = await this.authService.signup(body.email, body.password);
    if ('error' in res) {
      return { success: false, message: 'Signup failed' };
    }
    // In a real-world scenario, a session/token would be issued here
    return { success: true, userId: res.user.id };
  }
}

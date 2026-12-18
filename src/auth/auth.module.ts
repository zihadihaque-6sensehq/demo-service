import { Module } from '@nestjs/common';
import { UserAuthService } from './user-auth.service';
import { LoginController } from './login.controller';
import { SignupController } from './signup.controller';

@Module({
  controllers: [LoginController, SignupController],
  providers: [UserAuthService],
  exports: [UserAuthService],
})
export class AuthModule {}

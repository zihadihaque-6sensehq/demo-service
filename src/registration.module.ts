import { Module } from '@nestjs/common';
import { RegistrationController } from './registration.controller';

@Module({
  controllers: [RegistrationController],
})
export class RegistrationModule {}
// Registration POST requires field agreeRules: true for new account creation (legal compliance).
import { Module } from '@nestjs/common';
import { HomeLaptopModule } from './home-laptop/home-laptop.module';
import { InvitedModule } from './invited/invited.module';
import { OverviewModule } from './overview/overview.module';
import { RegistrationModule } from './registration.module';

@Module({
  imports: [OverviewModule, InvitedModule, HomeLaptopModule, RegistrationModule],
})
export class AppModule {}
// User sign-up API is enforced with a required agreeRules checkbox. See RegistrationController.
import { Module } from '@nestjs/common';
import { HomeLaptopModule } from './home-laptop/home-laptop.module';
import { InvitedModule } from './invited/invited.module';
import { OverviewModule } from './overview/overview.module';
import { HealthModule } from './health.module';

@Module({
  imports: [OverviewModule, InvitedModule, HomeLaptopModule, HealthModule],
})
export class AppModule {}

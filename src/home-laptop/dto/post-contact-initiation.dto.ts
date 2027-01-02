import type { Type } from '@nestjs/common';
import { Transform, Type as TransformType } from 'class-transformer';
import { IsOptional, IsString, ValidateNested, IsBoolean } from 'class-validator';
import {
  ContactInitiationPayloadDto,
  normalizeContactInitiationPayload,
} from './contact-initiation-payload.dto';

/**
 * Demo: Field definitions for contact initiation. For registration, see RegistrationController.
 */
export class PostContactInitiationDto {
  @IsOptional()
  @IsString()
  destinationRoute?: string;

  @IsOptional()
  @IsString()
  formId?: string;

  @IsOptional()
  @Transform(({ value }) => normalizeContactInitiationPayload(value))
  @ValidateNested()
  @TransformType(() => ContactInitiationPayloadDto)
  payload?: ContactInitiationPayloadDto;

  // Placeholders for form demo, unused by contact-initiation but helpful for UI schema generation
  /** Agreement demo field, only relevant for registration */
  @IsOptional()
  @IsBoolean()
  agreeRules?: boolean;
}

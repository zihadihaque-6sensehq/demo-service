import { Controller, Get, Res, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Controller('health')
export class HealthController {
  @Get()
  check(@Res() res: Response) {
    // Responds with 200 and no body content
    return res.status(HttpStatus.OK).send();
  }
}

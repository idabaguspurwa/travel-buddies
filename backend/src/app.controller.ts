import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('App')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Get API health status' })
  getHealth(): object {
    return this.appService.getHealth();
  }

  @Get('api')
  @ApiOperation({ summary: 'Get API information' })
  getApiInfo(): object {
    return this.appService.getApiInfo();
  }
}
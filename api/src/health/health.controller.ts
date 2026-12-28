import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Estado')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Comprueba que la API está en marcha' })
  @ApiOkResponse({ example: { status: 'ok' } })
  check() {
    return { status: 'ok' };
  }
}

import { Controller, Get } from '@nestjs/common'
import { Response } from '../../shared'

@Controller('health')
export class HealthController {
    @Get()
    health() {
        return new Response<any>()
    }
}

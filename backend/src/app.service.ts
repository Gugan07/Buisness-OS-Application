import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth(): object {
    return { status: 'ok', app: 'BusinessOS API', timestamp: new Date().toISOString() };
  }
}

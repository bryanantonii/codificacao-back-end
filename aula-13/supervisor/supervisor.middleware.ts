import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class SupervisorMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    next();
  }
}

import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch()
export class HttpErrorFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const contexto = host.switchToHttp();
    const resposta = contexto.getResponse<Response>();
    const requisicao = contexto.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : 500;

    const mensagem =
      exception instanceof HttpException
        ? exception.message
        : 'Ocorreu um erro interno no servidor.';

    resposta.status(status).json({
      statusCode: status,
      message: mensagem,
      timestamp: new Date().toISOString(),
      path: requisicao.originalUrl,
    });
  }
}
import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { ConvidadosService } from './convidados.service.js';
import { convidadosSchema } from './convidados.schema.js';
import type { CreateConvidadoDto } from './convidados.schema.js';
import { ConvidadoDto } from './convidados.dto.js';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';

@ApiTags('convidados')
@Controller('convidados')
export class ConvidadosController {

    constructor(private readonly convidadosService: ConvidadosService) {}

    @ApiOperation({ summary: 'Cadastrar um convidado' })
    @ApiResponse({ status: 201, description: 'Convidado cadastrado com sucesso' })
    @ApiResponse({ status: 400, description: 'Dados inválidos' })
    @ApiBody({ type: ConvidadoDto })
    @Post()
    criarConvidado(
        @Body(new ZodValidationPipe(convidadosSchema))
        dados: CreateConvidadoDto
    ) {
        return this.convidadosService.create(dados);
    }
}
import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LivrosService } from './livros.service.js';

@ApiTags('livros')
@Controller('livros')
export class LivrosController {

    constructor(private readonly livrosService: LivrosService) {}

    @ApiOperation({ summary: 'Listar todos os livros' })
    @ApiResponse({ status: 200, description: 'Livros encontrados com sucesso' })
    @Get()
    listarLivros() {
        return this.livrosService.findAll();
    }
}
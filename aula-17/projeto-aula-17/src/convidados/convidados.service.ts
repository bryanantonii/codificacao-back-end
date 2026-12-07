import { Injectable } from '@nestjs/common';
import type { CreateConvidadoDto } from './convidados.schema.js';

@Injectable()
export class ConvidadosService {

    private convidados: CreateConvidadoDto[] = [];

    create(dados: CreateConvidadoDto) {
        this.convidados.push(dados);
        return dados;
    }
}
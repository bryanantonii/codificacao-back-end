import { Body, Controller, Post } from '@nestjs/common';

import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';

import { funcionarioSchema } from './funcionarios.schema.js';

import type { CreateFuncionarioDto } from './funcionarios.schema.js';

@Controller('funcionarios')
export class FuncionariosController {
  @Post()
  criar(
    @Body(new ZodValidationPipe(funcionarioSchema))
    dados: CreateFuncionarioDto,
  ) {
    return {
      mensagem: 'Funcionário cadastrado com sucesso!',
      nome: dados.nome,
      email: dados.email,
      idade: dados.idade,
      departamento: dados.departamento,
    };
  }
}
import {
    Controller,
    Get,
    Param,
    Logger,
    BadRequestException,
    NotFoundException,
    InternalServerErrorException,
} from '@nestjs/common';

@Controller('produtos')
export class ProdutosController {
    private readonly logger = new Logger(ProdutosController.name);

    private produtos = [
        { id: 1, nome: 'Notbook Gamer', preco: 4500 },
        { id: 2, nome: 'Mouse Sem Fio', preco: 120 },
        { id: 3, nome: 'Teclado Mecânico', preco: 350 },
    ];

    @Get()
    listar() {
        return this.produtos;
    }

    @Get(':id')
    buscar(@Param('id') id: string) {
        const num = Number(id);
        if (!Number.isInteger(num)) {
            throw new BadRequestException(
                'O ID fornecido deve ser do tipo inteiro',
            );
        }

        const produto = this.produtos.find((p) => p.id === num);
        if (!produto) {
            throw new NotFoundException(
                `Produto ${num} não encontrado`,
            );
        }

        return produto;
    }

    @Get(':id/frete')
    frete(@Param('id') id: string) {
        const produto = this.buscar(id);
        try {
            return this.calcularFrete(produto.id);
        } catch (erro) {
            const stack = erro instanceof Error ? erro.stack : String(erro);
            this.logger.error('Falha no frete', stack);
            throw new InternalServerErrorException(
                'Não foi possível calcular o frete. Tente novamente.',
            );
        }
    }

    private calcularFrete(id: number) {
        if (id === 3) {
            throw new Error('ECONNREFUSED correios-interno.local:5432 (senha_api=segredo123)');
        }
        return { produtoId: id, frete: 25.0, prazoDias: 3 };
    }
}
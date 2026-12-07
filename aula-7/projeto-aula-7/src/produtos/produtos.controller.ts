import { Controller, Get, Query } from '@nestjs/common';

@Controller('produtos')
export class ProdutosController {
    //Slide 6:Get http://localhost:3000/produtos
    @Get()
    listarTodos() {
        return [
            { id: 1, nome: "Notebook", categoria: "eletronico" },
            { id: 2, nome: "Mouse", categoria: "eletronico" },
            { id: 3, nome: "Cadeira", categoria: "moveis" },
        ];
    }

    //Slide 7: Get http://localhost:3000/produtos/filtrar?categoria=moveis
    @Get("filtrar")
    filtrarPorCategoria(@Query("categoria") categoria: string) {
        console.log(`filtrado por: ${categoria}`);
        return `Buscando produtos da categoria: ${categoria}`;
    }
}
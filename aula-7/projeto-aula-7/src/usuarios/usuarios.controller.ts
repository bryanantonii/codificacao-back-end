import { Body, Controller, Post, HttpCode } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';

@Controller('usuarios')
export class UsuariosController {

    //Slide 10 e 11 POST http://localhost:3000/usuarios {Status 201 Created}
    @Post()
    criar(@Body() dados: CreateUsuarioDto) {
        console.log(`Novo usuário: `, dados.nome);
        return {
            mensagem: `Usuário ${dados.nome} criado!`,
            dados,
        };
    }

    //Slide 12 POST http:localhost:3000/usuarios/sair (Sttus 204 No Content)
    @Post("Sair")
    @HttpCode(204)
    sair() {
        console.log("Usuário saiu do sistema (Status 204");
    }
}
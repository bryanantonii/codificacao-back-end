import { ApiProperty } from '@nestjs/swagger';

export class ConvidadoDto {

    @ApiProperty({ example: 'João Silva' })
    nome!: string;

    @ApiProperty({ example: 'joao@email.com' })
    email!: string;
}
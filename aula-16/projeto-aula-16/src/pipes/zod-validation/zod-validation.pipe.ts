import { ArgumentMetadata, Injectable, BadRequestException, PipeTransform } from '@nestjs/common';
import { ZodType } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
    constructor(private schema: ZodType){}

    transform(valor: unknown) {//Método que roda Antes do controller receber o Bdu
        const r = this.schema.safeParse(valor);//Valida o objeto sem explodir exceção crua (devolve) 

        if(!r.success){//Se algum campo falhou nas regras do schema:
          const erros = r.error.issues.map(//Monta um array legivel com todos os erros de uma vez 
            (i) => `${i.path.join('.')}: ${i.message}`,//Ex: "nome: minimo 3 letras, "idade: minimo 18"
          );
          throw new BadRequestException(erros); //Barra na porta com Status 400 Bad Request!
        }
        return r.data; //Se passou, entrega o dado limpo e tipado para o controller
    }

}

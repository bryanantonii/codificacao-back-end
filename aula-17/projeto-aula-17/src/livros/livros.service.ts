import { Injectable } from "@nestjs/common";

@Injectable()
export class LivrosService {
    findAll(){
        return [
            { id: 1, titulo: 'Dom Casmurro'},
            { id: 2, titulo: 'O Pequeno Príncipe'},
            { id: 3, titulo: 'Harry Potter'}
        ];
    }
}
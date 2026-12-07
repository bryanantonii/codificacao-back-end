import { z } from 'zod';

export const convidadosSchema = z.object({
    nome: z.string().min(3),
    email: z.string().email()
});

export type CreateConvidadoDto = z.infer<typeof convidadosSchema>;
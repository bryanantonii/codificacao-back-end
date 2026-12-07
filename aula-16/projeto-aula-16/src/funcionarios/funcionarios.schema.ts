import { z } from 'zod';

export const funcionarioSchema = z.object({
    nome: z.string().min(3, 'mínimo 3 letras'),
    email: z.string().email('e-mail inválido'),
    idade: z
    .number()
    .int('idade deve ser um número inteiro')
    .min(18, 'mínimo 18')
    .max(65, 'maximo 65'),
    departamento: z.enum(['TI', 'RH', 'Vendas']),
    senha: z
    .string()
    .min(8, 'mínimo 8 caracteres')
    .regex(/[0-9]/, 'precisa de ao menos 1 número')
    .optional(),
});

export type CreateFuncionarioDto = z.infer<typeof funcionarioSchema>;
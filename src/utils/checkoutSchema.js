import { z } from 'zod'

export const checkoutSchema = z.object({
    name: z.string().min(3, 'Nome precisa ter pelo menos 3 caracteres'),
    email: z.string().email('E-mail inválido'),
    cardNumber: z
        .string()
        .min(16, 'Número do cartão precisa ter 16 dígitos')
        .max(19, 'Número do cartão inválido'),
    cardExpiry: z.string().min(5, 'Data de validade inválida (MM/AA)'),
    cardCvv: z.string().min(3, 'CVV inválido').max(4, 'CVV inválido'),
})
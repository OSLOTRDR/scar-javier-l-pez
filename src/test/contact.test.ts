import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact';
const valid = { name: 'Persona de prueba', email: 'test@example.com', service: 'Customer Experience', message: 'Me gustaría organizar la atención de mi negocio.' };
describe('Validación de consultas', () => {
  it('acepta un mensaje y un correo válidos', () => { expect(contactSchema.safeParse(valid).success).toBe(true); });
  it('rechaza un correo inválido', () => { expect(contactSchema.safeParse({ ...valid, email: 'sin-correo' }).success).toBe(false); });
  it('rechaza un mensaje demasiado corto', () => { expect(contactSchema.safeParse({ ...valid, message: 'Hola' }).success).toBe(false); });
  it('rechaza un nombre vacío', () => { expect(contactSchema.safeParse({ ...valid, name: ' ' }).success).toBe(false); });
  it('rechaza un servicio no ofrecido', () => { expect(contactSchema.safeParse({ ...valid, service: 'Trading' }).success).toBe(false); });
});

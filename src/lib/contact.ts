import { z } from 'zod';
import portraitAsset from '@/assets/oscar_portrait.png.asset.json';

export const contactDetails = {
  email: 'contacto@oscarjavierlopez.com',
  whatsapp: '+50578094470',
  linkedin: 'https://www.linkedin.com/in/soyoscarjavierlopez',
  instagram: 'https://www.instagram.com/soyoscarjavierlopez/',
  portrait: portraitAsset.url,
};
export const serviceNames = ['Customer Experience', 'Sales Support', 'Appointment Setting', 'Digital Operations', 'Customer Success', 'Colaboración'] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre (al menos 2 caracteres).').max(100),
  email: z.string().trim().email('Escribe un correo electrónico válido.').max(255),
  service: z.enum(serviceNames),
  message: z.string().trim().min(10, 'Cuéntame un poco más (al menos 10 caracteres).').max(3000),
  trap: z.string().max(200).default(''),
});

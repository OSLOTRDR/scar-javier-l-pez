import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact';
import nodemailer from 'nodemailer';

export const submitContact = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin
      .from('contact_submissions')
      .insert({
        id,
        name: data.name,
        email: data.email,
        service: data.service,
        message: data.message,
      });

    if (error) return { ok: false };

    if (!data.trap) {
      const transporter = nodemailer.createTransport({
        host: 'smtp.mx.cloudflare.net',
        port: 465,
        secure: true,
        auth: {
          user: 'api_token',
          pass: process.env.CF_API_TOKEN!,
        },
      });

      await transporter.sendMail({
        from: '"Contacto Web" <contacto@oscarjavierlopez.com>',
        to: 'contacto@oscarjavierlopez.com',
        replyTo: data.email,
        subject: 'Nueva consulta de tu página personal',
        text: `Nombre: ${data.name}\nCorreo: ${data.email}\nInterés: ${data.service}\n\n${data.message}`,
      });
    }

    return { ok: true };
  });

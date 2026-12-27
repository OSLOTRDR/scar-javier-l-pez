import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact';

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
      const res = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/email/sending/send`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.CF_API_TOKEN}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'contacto@oscarjavierlopez.com',
            to: 'contacto@oscarjavierlopez.com',
            reply_to: data.email,
            subject: 'Nueva consulta de tu página personal',
            text: `Nombre: ${data.name}\nCorreo: ${data.email}\nInterés: ${data.service}\n\n${data.message}`,
          }),
        }
      );

      if (!res.ok) {
        const err = await res.text();
        console.error('Cloudflare Email error:', err);
        return { ok: false };
      }
    }

    return { ok: true };
  });

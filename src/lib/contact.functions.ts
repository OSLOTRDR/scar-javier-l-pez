import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact';

export const submitContact = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from('contact_submissions').insert({ id, name: data.name, email: data.email, service: data.service, message: data.message });
    if (error) return { ok: false };
    if (!data.trap) {
      const { notifyOwner } = await import('@lovable.dev/email-js');
      await notifyOwner({ subject: 'Nueva consulta de tu página personal', text: `Nombre: ${data.name}\nCorreo: ${data.email}\nInterés: ${data.service}\n\n${data.message}`, replyTo: data.email }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `contact-${id}` });
    }
    return { ok: true };
  });

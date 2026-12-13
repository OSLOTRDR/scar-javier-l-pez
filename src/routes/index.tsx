import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, ArrowDown, ArrowRight, Check, Menu, X, MessageCircle, Mail, Plus, Minus, Linkedin, Instagram } from 'lucide-react';
import { contactDetails, contactSchema, serviceNames } from '@/lib/contact';
import { submitContact } from '@/lib/contact.functions';

const description = 'Acompaño a negocios digitales a mejorar la experiencia de sus clientes, organizar sus procesos y desarrollar oportunidades comerciales.';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Óscar Javier López | Customer Experience & Digital Operations' },
    { name: 'description', content: description },
    { property: 'og:title', content: 'Óscar Javier López | Personas, procesos y crecimiento' },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Index,
});
const services = [
  { title: 'Customer Experience', tag: 'RELACIONES QUE PERDURAN', description: 'Optimizo tus procesos de atención y comunicación para que cada interacción sea una experiencia coherente, cercana y de valor.', benefits: ['Atención más clara y consistente', 'Una mejor relación con tus clientes'] },
  { title: 'Sales Support', tag: 'CONVERSACIONES CON PROPÓSITO', description: 'Acompaño a tus prospectos durante el proceso comercial, desde el primer contacto hasta el seguimiento y el soporte postventa.', benefits: ['Seguimiento organizado de prospectos', 'Continuidad antes y después de la venta'] },
  { title: 'Appointment Setting', tag: 'OPORTUNIDADES BIEN CONECTADAS', description: 'Apoyo la prospección, la calificación de leads y la coordinación de reuniones comerciales con las personas adecuadas.', benefits: ['Prospectos alineados con tu propuesta', 'Una agenda comercial mejor organizada'] },
  { title: 'Digital Operations', tag: 'ORDEN PARA AVANZAR', description: 'Organizo procesos, documentación y manuales para construir una estructura de soporte clara y práctica para tu negocio.', benefits: ['Procesos documentados y replicables', 'Mayor claridad para tu equipo'] },
  { title: 'Customer Success', tag: 'ACOMPAÑAMIENTO QUE SUMA', description: 'Acompaño el onboarding y el seguimiento de tus clientes para ayudarles a comprender, aprovechar y conectar con tu propuesta.', benefits: ['Una bienvenida más sencilla', 'Acompañamiento a lo largo de la relación'] },
];
const experience = [
  { name: 'Cala Enterprises', subtitle: 'BY ISMAEL CALA', role: 'Soporte, liderazgo & Customer Experience', text: 'Soporte técnico, liderazgo del equipo de soporte y onboarding de nuevos clientes. Una experiencia centrada en optimizar los procesos de atención y la relación con las personas.', tags: ['Liderazgo de equipos', 'Soporte técnico', 'Onboarding', 'Procesos CX'] },
  { name: 'Agency Setter', subtitle: 'BY KAVAK CONSULTING', role: 'Liderazgo comercial & Appointment Setting', text: 'Liderazgo de equipos de prospección, calificación de leads y agendamiento de reuniones. Mentorización y onboarding de agencias comerciales.', tags: ['Prospección', 'Calificación de leads', 'Mentorización', 'Operaciones comerciales'] },
  { name: 'WOW CX', subtitle: 'CUSTOMER EXPERIENCE CONSULTING', role: 'Consultoría de experiencia del cliente', text: 'Consultoría de Customer Experience para compañías aseguradoras multinacionales, con una mirada estratégica sobre las relaciones y los procesos de atención.', tags: ['Consultoría CX', 'Experiencia del cliente', 'Visión estratégica'] },
];
const nav = [['Sobre mí', 'sobre-mi'], ['Servicios', 'servicios'], ['Experiencia', 'experiencia'], ['Mi filosofía', 'filosofia']];
function Index() {
  const [menu, setMenu] = useState(false);
  const [compactHeader, setCompactHeader] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(0);
  const [selected, setSelected] = useState('Colaboración');
  const [validation, setValidation] = useState('');
  const submit = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: submit });
  useEffect(() => {
    setHydrated(true);
    const updateHeader = () => setCompactHeader(window.scrollY > 24);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const result = contactSchema.safeParse({ name: fields.get('name'), email: fields.get('email'), message: fields.get('message'), service: selected, trap: fields.get('company') ?? '' });
    if (!result.success) { setValidation(result.error.issues[0]?.message ?? 'Revisa los campos.'); return; }
    setValidation('');
    mutation.mutate({ data: result.data });
  }
  return <div className="site-shell">
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <div className={`cover header-shell ${compactHeader ? 'is-compact' : ''}`}>
    <header className="site-header"><a href="#inicio" className="wordmark">Óscar Javier López<span>PERSONAS · PROCESOS · CRECIMIENTO</span></a>
      <nav aria-label="Navegación principal" className="desktop-nav">{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <div className="header-actions">
        <div className="social-links" aria-label="Redes sociales">
          <a className="social-link" href={contactDetails.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn de Óscar Javier López" title="LinkedIn"><Linkedin size={17}/></a>
          <a className="social-link" href={contactDetails.instagram} target="_blank" rel="noreferrer" aria-label="Instagram de Óscar Javier López" title="Instagram"><Instagram size={17}/></a>
        </div>
        <a href="#contacto" className="header-contact">Hablemos <ArrowUpRight size={16}/></a>
      </div>
      <button className="menu-toggle" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      {menu && <nav aria-label="Navegación móvil" className="mobile-nav">{nav.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}<a href="#contacto" onClick={() => setMenu(false)}>Hablemos de tu proyecto</a></nav>}
    </header>
    </div>
    <main id="contenido">
      <div className="cover">
      <section id="inicio" className="hero section-wrap">
        <div className="hero-copy"><div className="eyebrow"><span className="tiny-line"/> UNA VISIÓN HUMANA DEL NEGOCIO DIGITAL</div>
          <h1>Buenas experiencias.<br/>Mejores procesos.<br/><em>Más posibilidades.</em></h1>
          <p className="hero-intro">Soy Óscar Javier López.</p><p className="hero-description">Acompaño a negocios digitales a fortalecer su atención, conectar con sus clientes y transformar cada interacción en una oportunidad para crecer.</p>
          <div className="hero-actions"><a className="button-primary" href="#servicios">Conoce mis servicios <ArrowUpRight size={18}/></a><a className="text-link" href="#contacto">Hablemos de tu proyecto <ArrowUpRight size={17}/></a></div>
          <div className="hero-specialties">Digital Business Operations <span>/</span> Customer Experience <span>/</span> Client Support</div>
        </div>
        <div className="portrait-panel">{contactDetails.portrait ? <img src={contactDetails.portrait} alt="Óscar Javier López" fetchPriority="high" width={520} height={680}/> : <><div className="portrait-arch"/><div className="portrait-type">El lado<br/><em>humano</em><br/>del negocio.</div></>}
          <div className="portrait-bottom"><span>ESTRATEGIA CON CERCANÍA.</span>{!contactDetails.portrait && <span>Espacio para mi fotografía</span>}</div>
        </div>
        <a className="discover" href="#sobre-mi"><ArrowDown size={15}/> Descubre cómo puedo ayudarte</a>
      </section>
      </div>
      <div className="expertise-strip"><div>Una buena experiencia empieza por escuchar.</div><span>Claridad en los procesos. Cercanía en las relaciones.</span><span className="strip-star">✳</span></div>
      <section id="sobre-mi" className="about section-wrap section-space"><div className="section-label"><span>SOBRE MÍ</span><h2>Detrás de cada<br/>proceso, <em>hay personas.</em></h2></div><div className="about-content"><p className="large-copy">Creo en los negocios que crecen sin perder de vista a las personas que los hacen posibles.</p><p>Mi trayectoria conecta la atención al cliente, el soporte técnico, el liderazgo de equipos y los procesos comerciales. En cada etapa he aprendido a escuchar mejor, adaptarme y encontrar maneras más claras de trabajar.</p><p>Hoy reúno esa experiencia para acompañar, de forma independiente, a emprendedores y negocios digitales que quieren cuidar a sus clientes y organizar sus operaciones con intención.</p><div className="about-note"><span className="tiny-line"/> Una mirada estratégica. Un trato cercano.</div></div></section>
      <section id="servicios" className="services-section section-space"><div className="section-wrap"><div className="section-heading"><div><span className="section-kicker">CÓMO PUEDO AYUDARTE</span><h2>Tu negocio, <em>mejor acompañado.</em></h2></div><p>Soluciones que conectan a las personas,<br/>ordenan procesos y abren oportunidades.</p></div><div className="services-list">{services.map((service, index) => <article className={`service-row ${expanded === index ? 'is-open' : ''}`} key={service.title}><button className="service-toggle" onClick={() => setExpanded(expanded === index ? null : index)} aria-expanded={expanded === index} aria-controls={`service-${index}`}><span className="service-number">0{index+1}</span><span className="service-title">{service.title}</span><span className="service-tag">{service.tag}</span><span className="service-icon">{expanded === index ? <Minus size={20}/> : <Plus size={20}/>}</span></button><div id={`service-${index}`} hidden={expanded !== index} className="service-detail"><p>{service.description}</p><div><ul>{service.benefits.map(benefit => <li key={benefit}><Check size={14}/>{benefit}</li>)}</ul><a href="#contacto" className="text-link" onClick={() => {setSelected(service.title); mutation.reset();}}>Conversemos sobre este servicio <ArrowUpRight size={16}/></a></div></div></article>)}</div><div className="services-footnote">Para emprendedores, empresas digitales, academias online y consultores.</div></div></section>
      <section id="experiencia" className="experience section-wrap section-space"><div className="section-heading"><div><span className="section-kicker">EXPERIENCIA & PROYECTOS</span><h2>Experiencia real.<br/><em>Aprendizaje constante.</em></h2></div><p>Distintos equipos, un mismo propósito:<br/>hacer que las cosas funcionen mejor.</p></div><div className="experience-grid">{experience.map((item, index) => <article key={item.name} className="experience-item"><div className="experience-top"><span>0{index+1}</span><ArrowUpRight size={20}/></div><h3>{item.name}</h3><span className="company-subtitle">{item.subtitle}</span><h4>{item.role}</h4><p>{item.text}</p><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div></section>
      <section id="filosofia" className="philosophy"><div className="section-wrap"><span className="section-kicker">MI FILOSOFÍA</span><span className="quote-mark">“</span><h2>Los negocios crecen cuando<br/>las personas tienen una<br/><em>buena experiencia.</em></h2><div className="philosophy-bottom"><span>Óscar Javier López</span><p>Escuchar con atención. Comunicar con claridad.<br/>Organizar con intención. Acompañar con compromiso.</p></div></div></section>
      <section id="contacto" className="contact section-wrap section-space"><div className="contact-copy"><span className="section-kicker">CONSTRUYAMOS ALGO JUNTOS</span><h2>Una conversación.<br/><em>Muchas posibilidades.</em></h2><p>Cuéntame en qué momento está tu negocio y qué te gustaría mejorar. Conversemos sobre tu proyecto o una posible colaboración.</p><div className="contact-links">{contactDetails.whatsapp ? <a href={`https://wa.me/${contactDetails.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hola Óscar, me gustaría conversar sobre mi proyecto.')}`} target="_blank" rel="noreferrer" className="text-link"><MessageCircle size={19}/> Conversemos por WhatsApp <ArrowUpRight size={16}/></a> : <button className="text-link" onClick={() => setValidation('WhatsApp estará disponible pronto. Puedes contactarme mediante este formulario.')}><MessageCircle size={19}/> Conversemos por WhatsApp <ArrowUpRight size={16}/></button>}{contactDetails.email ? <a className="text-link" href={`mailto:${contactDetails.email}`}><Mail size={18}/>{contactDetails.email}</a> : <span className="contact-pending"><Mail size={17}/> Correo de contacto por confirmar</span>}</div></div><div className="contact-form-wrap">{mutation.data?.ok ? <div className="success-message" role="status"><Check size={32}/><h3>Gracias por abrir la conversación.</h3><p>Tu mensaje se ha recibido. Me pondré en contacto contigo por correo.</p><button className="text-link" onClick={() => mutation.reset()}>Enviar otro mensaje <ArrowRight size={17}/></button></div> : <form onSubmit={handleSubmit} noValidate><div className="form-row"><label>Tu nombre<input name="name" required minLength={2} maxLength={100} placeholder="¿Cómo te llamas?" autoComplete="name"/></label><label>Tu correo<input name="email" type="email" required maxLength={255} placeholder="nombre@tuempresa.com" autoComplete="email"/></label></div><label>¿En qué puedo ayudarte?<select value={selected} onChange={event => setSelected(event.target.value)}>{serviceNames.map(name => <option key={name}>{name}</option>)}</select></label><label>Cuéntame sobre tu proyecto<textarea name="message" required minLength={10} maxLength={3000} rows={4} placeholder="Tu negocio, tus ideas, lo que te gustaría mejorar…"/></label><div className="honeypot" aria-hidden="true"><label>Empresa<input name="company" tabIndex={-1} autoComplete="off"/></label></div><p className="form-privacy">Usaré tus datos únicamente para responder a tu consulta.</p><button className="button-primary form-submit" type="submit" disabled={!hydrated || mutation.isPending}>{mutation.isPending ? 'Enviando…' : 'Enviemos esa primera idea'}<ArrowUpRight size={18}/></button></form>}{validation && <p className="form-feedback" role="alert">{validation}</p>}{(mutation.isError || mutation.data?.ok === false) && <p className="form-feedback" role="alert">No se pudo enviar el mensaje. Inténtalo de nuevo.</p>}</div></section>
    </main><footer className="footer section-wrap"><a className="footer-name" href="#inicio">Óscar Javier López<span>Personas. Procesos. Crecimiento.</span></a><p>© {new Date().getFullYear()} Óscar Javier López.</p><a className="text-link" href="#inicio">Volver arriba <ArrowUpRight size={15}/></a></footer>
  </div>;
}

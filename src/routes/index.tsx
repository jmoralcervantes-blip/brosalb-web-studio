import { createFileRoute } from "@tanstack/react-router";
import { Header } from '@/components/brosalb/Header';
import { Hero } from '@/components/brosalb/Hero';
import { Digital } from '@/components/brosalb/Digital';
import { Proyectos } from '@/components/brosalb/Proyectos';
import { Contacto } from '@/components/brosalb/Contacto';
import { Footer } from '@/components/brosalb/Footer';

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brosalb | Inteligencia artificial, redes sociales y webs" },
      { name: "description", content: "Agentes de IA que atienden a tus clientes, automatizaciones, contenido y campañas para redes sociales, y webs y tiendas online para tu negocio." },
      { property: "og:title", content: "Brosalb | Inteligencia artificial, redes sociales y webs" },
      { property: "og:description", content: "IA, redes y webs para tu negocio. Agentes de atención, automatizaciones, contenido para redes y webs que venden." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <><Header /><main><Hero /><Digital /><Proyectos /><Contacto /></main><Footer /></>
  );
}

import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Heading,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";
import OfferBrowser from "../components/OfferBrowser";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero bright-hero">
        <div className="wrap hero-inner">
          <HeroCopy />
          <Photo />
        </div>
      </section>
      <section className="bright-question section">
        <div className="wrap">
          <p className="eyebrow">Dia de banho, dia de alegria</p>
          <h2>Seu próximo horário começa com uma conversa.</h2>
          <p>Conte o que seu pet precisa e confirme com a equipe a melhor opção de cuidado.</p>
        </div>
      </section>
      <section className="bright-question section">
        <div className="wrap">
          <Heading
            title="O que vamos cuidar hoje?"
            description="Escolha uma opção de banho ou tosa."
          />
          <OfferBrowser />
        </div>
      </section>
      <Steps title="Seu próximo horário em três passos" />
      <section className="special-band sunny-band">
        <div className="wrap">
          <div>
            <h2>Estamos no Parque da Matriz.</h2>
            <p>Combine a visita antes de sair.</p>
          </div>
          <Link href="/contato" className="btn">
            Consultar localização
          </Link>
        </div>
      </section>
      <FAQ />
      <ContactPanel />
    </>
  );
}

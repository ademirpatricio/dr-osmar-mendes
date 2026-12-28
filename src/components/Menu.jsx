import { useState } from 'react';
import { whatsapp } from '../dados/contato.js';

const paginas = [
  { nome: 'Início', endereco: '/' },
  { nome: 'Sobre', endereco: '/sobre/' },
  { nome: 'Atendimento', endereco: '/atendimento/' },
  { nome: 'Contato', endereco: '/contato/' },
];

export default function Menu({ paginaAtual }) {
  // Guarda se o menu do celular está aberto. Começa fechado.
  const [aberto, setAberto] = useState(false);

  return (
    <>
      <button
        className="menu-botao"
        type="button"
        aria-expanded={aberto}
        aria-controls="menu"
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setAberto(!aberto)}
      >
        {/* Aberto mostra um X. Fechado mostra as três linhas. */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d={aberto ? 'M5 5l14 14M19 5L5 19' : 'M2 3.25h20M2 12h20M2 20.75h20'} />
        </svg>
      </button>

      <nav className={aberto ? 'menu aberto' : 'menu'} id="menu" aria-label="Menu principal">
        {paginas.map((pagina) => (
          <a
            key={pagina.endereco}
            href={pagina.endereco}
            aria-current={pagina.endereco === paginaAtual ? 'page' : undefined}
          >
            {pagina.nome}
          </a>
        ))}
        <a className="botao" href={whatsapp}>
          Falar no WhatsApp
        </a>
      </nav>
    </>
  );
}

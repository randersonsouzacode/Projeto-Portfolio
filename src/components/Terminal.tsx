import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { perfil } from '../data/perfil';

interface Linha {
  id: number;
  conteudo: ReactNode;
  classe?: string;
}

const PROMPT = `${perfil.nomeCurto.toLowerCase()}@dev:~$`;

/** Comandos que abrem páginas do site */
const paginas: Record<string, string> = {
  inicio: '/',
  sobre: '/sobre',
  carreira: '/carreira',
  projetos: '/projetos',
  skills: '/skills',
  skill: '/skills',
  certificados: '/certificados',
  certificado: '/certificados',
  contato: '/contato',
};

const linhasIniciais: Linha[] = [
  { id: 0, conteudo: `Bem-vindo ao terminal do ${perfil.nomeCurto}.`, classe: 'terminal-welcome' },
  { id: 1, conteudo: 'Digite help para ver os comandos disponíveis.', classe: 'terminal-muted' },
];

export default function Terminal() {
  const [linhas, setLinhas] = useState<Linha[]>(linhasIniciais);
  const [comando, setComando] = useState('');
  const proximoId = useRef(linhasIniciais.length);
  const telaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // rola para a última linha sempre que aparece uma nova
  useEffect(() => {
    if (telaRef.current) telaRef.current.scrollTop = telaRef.current.scrollHeight;
  }, [linhas]);

  const novaLinha = (conteudo: ReactNode, classe?: string): Linha => ({
    id: proximoId.current++,
    conteudo,
    classe,
  });

  const executar = (entrada: string) => {
    const cmd = entrada.trim().toLowerCase();
    const saida: Linha[] = [
      novaLinha(
        <>
          <span className="terminal-prompt">{PROMPT}</span> {cmd}
        </>,
      ),
    ];

    if (cmd === 'clear') {
      setLinhas([]);
      return;
    }

    if (cmd === 'help') {
      saida.push(
        novaLinha('Comandos deste console:', 'terminal-muted'),
        novaLinha('whoami     — breve apresentação'),
        novaLinha('stack      — tecnologias que uso'),
        novaLinha('ls         — páginas do site'),
        novaLinha('clear      — limpar a tela'),
        novaLinha('help       — esta lista'),
        novaLinha('Também dá para abrir uma página digitando o nome dela.', 'terminal-muted'),
      );
    } else if (cmd === 'whoami') {
      saida.push(
        novaLinha(`${perfil.nome} — ${perfil.cargo.toLowerCase()}.`),
        novaLinha(`${perfil.cidade}. Vindo de 6+ anos em suporte e infraestrutura de TI.`),
      );
    } else if (cmd === 'stack') {
      saida.push(novaLinha('TypeScript · React Native · Expo · Supabase · Node.js · Git'));
    } else if (cmd === 'ls') {
      saida.push(novaLinha('inicio  sobre  carreira  projetos  skills  certificados  contato'));
    } else if (paginas[cmd]) {
      saida.push(novaLinha('abrindo arquivo...', 'terminal-muted'));
      window.setTimeout(() => navigate(paginas[cmd]), 500);
    } else if (cmd) {
      saida.push(novaLinha(`comando não encontrado: ${cmd}. tente "help".`, 'terminal-error'));
    }

    setLinhas((atuais) => [...atuais, ...saida]);
  };

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key !== 'Enter') return;
    executar(comando);
    setComando('');
  };

  return (
    <div className="terminal reveal">
      <div className="terminal-bar">
        <div className="terminal-dots" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <span className="terminal-title">{perfil.nomeCurto.toLowerCase()} — terminal</span>
        <span className="terminal-language">.tsx</span>
      </div>

      <div className="terminal-screen" ref={telaRef} onClick={() => inputRef.current?.focus()}>
        <div className="terminal-output">
          {linhas.map((linha) => (
            <div key={linha.id} className={`terminal-line ${linha.classe ?? ''}`.trim()}>
              {linha.conteudo}
            </div>
          ))}
        </div>

        <div className="terminal-row">
          <span className="terminal-prompt">{PROMPT}</span>
          <input
            ref={inputRef}
            className="terminal-input"
            type="text"
            autoComplete="off"
            spellCheck={false}
            aria-label="Digite um comando do terminal"
            placeholder="help"
            value={comando}
            onChange={(evento) => setComando(evento.target.value)}
            onKeyDown={aoTeclar}
          />
        </div>
      </div>
    </div>
  );
}

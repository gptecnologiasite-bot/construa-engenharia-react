import { useEffect, useMemo, useState } from "react";

/* ==========================================================
   Construa Engenharia (React)
   PERSONALIZAR: troque os preços em PROFISSIONAIS.
   Cada profissional tem seu preço mensal diferente.
   ========================================================== */
const WHATSAPP_NUMERO = "5511999999999";
const NOME_NEGOCIO = "Construa Engenharia";

const PROFISSIONAIS = [
  { id: "engenheiro", nome: "Engenheiro Civil", desc: "Responsável técnico da obra", precoMes: 12000, qtd: 1, sigla: "EN" },
  { id: "arquiteto", nome: "Arquiteto", desc: "Projeto arquitetônico e fachada", precoMes: 9000, qtd: 1, sigla: "AR" },
  { id: "mestre", nome: "Mestre de Obras", desc: "Comanda o canteiro no dia a dia", precoMes: 7500, qtd: 1, sigla: "MO" },
  { id: "pedreiro-senior", nome: "Pedreiro Sênior", desc: "Alvenaria estrutural e acabamento fino", precoMes: 5400, qtd: 1, sigla: "P1" },
  { id: "pedreiro", nome: "Pedreiro", desc: "Alvenaria, reboco e contrapiso", precoMes: 4800, qtd: 2, sigla: "P2" },
  { id: "servente", nome: "Servente / Ajudante", desc: "Preparo, carga e limpeza do canteiro", precoMes: 2800, qtd: 2, sigla: "SE" },
  { id: "eletricista", nome: "Eletricista", desc: "Instalações elétricas e quadros", precoMes: 5500, qtd: 1, sigla: "EL" },
  { id: "encanador", nome: "Encanador", desc: "Hidráulica, esgoto e água fria/quente", precoMes: 5200, qtd: 1, sigla: "HD" },
  { id: "pintor", nome: "Pintor", desc: "Massa, pintura interna e externa", precoMes: 4200, qtd: 1, sigla: "PI" },
  { id: "gesseiro", nome: "Gesseiro", desc: "Forros, drywall e sancas", precoMes: 4500, qtd: 1, sigla: "GE" },
  { id: "carpinteiro", nome: "Carpinteiro", desc: "Formas, telhado e esquadrias de madeira", precoMes: 4600, qtd: 0, sigla: "CA" },
];

const TIPOS_OBRA = [
  { id: "casa-padrao", nome: "Casa padrão", custoM2: 1900 },
  { id: "casa-alto", nome: "Casa alto padrão", custoM2: 2900 },
  { id: "predio", nome: "Prédio residencial", custoM2: 2300 },
  { id: "reforma", nome: "Reforma", custoM2: 900 },
];

/* Equipes sugeridas dos botões de preset */
const PRESETS = {
  casa: { area: 80, meses: 8, tipoId: "casa-padrao", qtds: { engenheiro: 1, arquiteto: 1, mestre: 1, "pedreiro-senior": 1, pedreiro: 2, servente: 2, eletricista: 1, encanador: 1, pintor: 1, gesseiro: 0, carpinteiro: 0 } },
  casagrande: { area: 220, meses: 12, tipoId: "casa-alto", qtds: { engenheiro: 1, arquiteto: 1, mestre: 1, "pedreiro-senior": 2, pedreiro: 4, servente: 3, eletricista: 1, encanador: 1, pintor: 2, gesseiro: 1, carpinteiro: 1 } },
  predio: { area: 1200, meses: 18, tipoId: "predio", qtds: { engenheiro: 2, arquiteto: 1, mestre: 2, "pedreiro-senior": 3, pedreiro: 8, servente: 8, eletricista: 2, encanador: 2, pintor: 3, gesseiro: 2, carpinteiro: 2 } },
};

const SERVICOS = [
  { num: "01", titulo: "Casas residenciais", texto: "Construção completa de casas do projeto à entrega, com cronograma de obra e relatórios semanais." },
  { num: "02", titulo: "Prédios residenciais e comerciais", texto: "Estrutura, alvenaria, instalações e acabamento de prédios com gestão profissional de canteiro." },
  { num: "03", titulo: "Projetos e regularização", texto: "Projeto arquitetônico e estrutural, aprovação na prefeitura, alvará e Habite-se." },
  { num: "04", titulo: "Reformas e ampliações", texto: "Reforma total ou parcial, segundo pavimento, ampliação da garagem e modernização de fachadas." },
  { num: "05", titulo: "Fundações e estrutura", texto: "Fundação, lajes, vigas e pilares em concreto armado com cálculo estrutural próprio." },
  { num: "06", titulo: "Gestão e fiscalização de obra", texto: "Você já tem o terreno ou o projeto? Nós gerenciamos a mão de obra e conferimos cada etapa." },
];

const PASSOS = [
  { num: "1", titulo: "Projeto e visita", texto: "Conversamos sobre seu terreno e sua ideia. O engenheiro visita o local e propõe o projeto." },
  { num: "2", titulo: "Monte sua equipe", texto: "Na calculadora, você escolhe quantos engenheiros, pedreiros e serventes entram na obra — cada um com seu preço mensal." },
  { num: "3", titulo: "Veja o valor final", texto: "A soma da equipe + materiais estimados mostra o total. Se mudar um profissional, o total muda na hora." },
  { num: "4", titulo: "Obra e entrega", texto: "Contrato, cronograma, relatórios semanais com fotos e termo de entrega ao concluir." },
];

const OBRAS = [
  { titulo: "Casa Horizonte", detalhe: "180 m² • 10 meses • estrutura em concreto armado", src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80", fallback: "https://picsum.photos/seed/obra1/900/600", alt: "Casa moderna construída" },
  { titulo: "Ed. Central", detalhe: "1.200 m² • 18 meses • 4 pavimentos comerciais", src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80", fallback: "https://picsum.photos/seed/obra2/900/600", alt: "Fachada de prédio comercial" },
  { titulo: "Reforma Jardim", detalhe: "95 m² • 4 meses • reforma completa com ampliação", src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80", fallback: "https://picsum.photos/seed/obra3/900/600", alt: "Interior de casa reformada" },
];

const DEPOIMENTOS = [
  { texto: "“A calculadora do site bateu com o contrato. Montei a equipe, vi o valor final e não teve surpresa nenhuma na obra.”", autor: "— Roberto e Ana M., casa em Campinas" },
  { texto: "“Relatório toda semana com fotos e medição do que foi gasto. Transparência total do engenheiro responsável.”", autor: "— Construtora parceira, prédio comercial" },
  { texto: "“Entregaram 12 dias antes do prazo e dentro do orçamento somado no início. Recomendo sem pensar.”", autor: "— Família Duarte, casa em Sorocaba" },
];

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function Img({ src, fallback, alt, ...rest }) {
  const [atual, setAtual] = useState(src);
  return <img src={atual} alt={alt} onError={() => { if (atual !== fallback) setAtual(fallback); }} {...rest} />;
}

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [comSombra, setComSombra] = useState(false);

  /* Calculadora — estado */
  const [qtds, setQtds] = useState(() => Object.fromEntries(PROFISSIONAIS.map((p) => [p.id, p.qtd])));
  const [tipoId, setTipoId] = useState("casa-padrao");
  const [area, setArea] = useState(120);
  const [meses, setMeses] = useState(8);
  const [aviso, setAviso] = useState({ tipo: "", texto: "" });

  useEffect(() => {
    const aoRolar = () => setComSombra(window.scrollY > 8);
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".revelar:not(.visivel)").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const calc = useMemo(() => {
    const mesesOk = Math.min(60, Math.max(1, Math.floor(Number(meses) || 0)));
    const areaOk = Math.max(0, Number(area) || 0);
    const tipo = TIPOS_OBRA.find((t) => t.id === tipoId) || TIPOS_OBRA[0];
    const linhas = PROFISSIONAIS.map((p) => {
      const qtd = qtds[p.id] || 0;
      return { ...p, qtd, subtotalMes: p.precoMes * qtd, subtotalPeriodo: p.precoMes * qtd * mesesOk };
    }).filter((l) => l.qtd > 0);
    const maoObra = linhas.reduce((soma, l) => soma + l.subtotalPeriodo, 0);
    const materiais = areaOk * tipo.custoM2;
    return { meses: mesesOk, area: areaOk, tipo, linhas, maoObra, materiais, total: maoObra + materiais };
  }, [qtds, tipoId, area, meses]);

  const definirQtd = (id, valor) => {
    const v = Math.min(50, Math.max(0, Math.floor(Number(valor) || 0)));
    setQtds((antes) => ({ ...antes, [id]: v }));
  };

  const aplicarPreset = (chave) => {
    const preset = PRESETS[chave];
    if (!preset) return;
    setQtds(preset.qtds);
    setArea(preset.area);
    setMeses(preset.meses);
    setTipoId(preset.tipoId);
    document.getElementById("orcamento")?.scrollIntoView({ behavior: "smooth" });
  };

  const montarTexto = () => [
    `Olá, ${NOME_NEGOCIO}! Montei um orçamento pelo site:`,
    ``,
    `Obra: ${calc.tipo.nome} • Área: ${calc.area} m² • Período: ${calc.meses} meses`,
    ``,
    `Equipe (cada profissional com seu preço):`,
    ...calc.linhas.map((l) => `- ${l.qtd}x ${l.nome}: ${brl(l.precoMes)}/mês = ${brl(l.subtotalPeriodo)} em ${calc.meses} meses`),
    ``,
    `Mão de obra da equipe: ${brl(calc.maoObra)}`,
    `Materiais estimados: ${brl(calc.materiais)}`,
    `VALOR FINAL ESTIMADO: ${brl(calc.total)}`,
  ].join("\n");

  const pedirWhats = () => {
    if (!calc.linhas.length) {
      setAviso({ tipo: "erro", texto: "Escolha pelo menos um profissional na equipe para pedir o orçamento." });
      return;
    }
    setAviso({ tipo: "ok", texto: "Abrindo o WhatsApp com o resumo completo dos valores..." });
    window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(montarTexto())}`, "_blank", "noopener");
  };

  const copiarResumo = async () => {
    try {
      await navigator.clipboard.writeText(montarTexto());
      setAviso({ tipo: "ok", texto: "Resumo copiado! Cole onde quiser (WhatsApp, e-mail...)." });
    } catch {
      setAviso({ tipo: "erro", texto: "Não consegui copiar automaticamente — use o botão do WhatsApp." });
    }
  };

  return (
    <>
      <a className="pular" href="#inicio">Pular para o conteúdo</a>

      <header className={`topo${comSombra ? " com-sombra" : ""}`}>
        <a className="logo" href="#inicio" aria-label="Construa Engenharia — início">
          <span className="logo-marca" aria-hidden="true">C</span>
          <span className="logo-texto">Construa <strong>Engenharia</strong></span>
        </a>
        <button
          className="menu-btn" aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto} aria-controls="menuPrincipal"
          onClick={() => setMenuAberto((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
        <nav className={`menu${menuAberto ? " aberto" : ""}`} id="menuPrincipal" aria-label="Menu principal" onClick={() => setMenuAberto(false)}>
          <a href="#servicos">Serviços</a>
          <a href="#processo">Como funciona</a>
          <a href="#equipe">Equipe e preços</a>
          <a href="#obras">Obras</a>
          <a href="#contato">Contato</a>
          <a href="#orcamento" className="btn btn-primario btn-pequeno">Montar orçamento</a>
        </nav>
      </header>

      <main>
        {/* Início */}
        <section className="hero" id="inicio">
          <div className="hero-texto revelar">
            <p className="eyebrow">Engenharia civil • Casas e prédios</p>
            <h1>Construímos sua casa ou prédio <span>com orçamento transparente</span></h1>
            <p className="hero-sub">
              Você monta a equipe da obra — engenheiro, mestre, pedreiros, eletricista,
              encanador e serventes —, cada profissional com seu preço, e a soma mostra
              o valor final na hora, sem surpresas.
            </p>
            <div className="hero-acoes">
              <a className="btn btn-primario" href="#orcamento">Simular meu orçamento</a>
              <a className="btn btn-secundario" href="#obras">Ver obras realizadas</a>
            </div>
            <ul className="hero-numeros">
              <li><strong>+120</strong><span>obras entregues</span></li>
              <li><strong>18 mil m²</strong><span>construídos</span></li>
              <li><strong>15 anos</strong><span>de experiência</span></li>
            </ul>
          </div>
          <div className="hero-foto revelar">
            <Img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1100&q=80" fallback="https://picsum.photos/seed/obra-hero/1100/800" alt="Canteiro de obras com gruas e estrutura de prédio em construção" width="1100" height="800" fetchpriority="high" />
            <p className="hero-selo">Orçamento<br /><strong>item a item, sem surpresa</strong></p>
          </div>
        </section>

        {/* Serviços */}
        <section className="secao" id="servicos">
          <p className="eyebrow centro">Nossos serviços</p>
          <h2 className="centro">Da fundação à entrega das chaves</h2>
          <p className="subtitulo centro">Projetos, execução e gestão completa da obra com equipe própria e terceirizada conferida por nós.</p>
          <div className="grade-servicos">
            {SERVICOS.map((s) => (
              <article className="servico revelar" key={s.num}>
                <span className="servico-num" aria-hidden="true">{s.num}</span>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Como funciona */}
        <section className="secao fundo-cinza" id="processo">
          <p className="eyebrow centro">Como funciona</p>
          <h2 className="centro">Contratação clara, do início ao fim</h2>
          <div className="processo-grade">
            {PASSOS.map((p) => (
              <article className="passo revelar" key={p.num}>
                <span className="passo-num">{p.num}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Equipe e preços */}
        <section className="secao" id="equipe">
          <p className="eyebrow centro">Equipe e preços</p>
          <h2 className="centro">Cada profissional tem um preço. Some tudo e veja o final.</h2>
          <p className="subtitulo centro">
            Ajuste a quantidade de cada profissional. O resumo soma todos os preços
            pelo período da obra e mostra o valor final da mão de obra.
          </p>

          <div className="presets" aria-label="Equipes sugeridas por tipo de obra">
            <button type="button" className="btn btn-secundario" onClick={() => aplicarPreset("casa")}>Equipe para casa pequena</button>
            <button type="button" className="btn btn-secundario" onClick={() => aplicarPreset("casagrande")}>Equipe para casa grande</button>
            <button type="button" className="btn btn-secundario" onClick={() => aplicarPreset("predio")}>Equipe para prédio</button>
          </div>

          <div className="equipe-grade">
            {PROFISSIONAIS.map((p) => (
              <article className="profissional" key={p.id}>
                <div className="prof-topo">
                  <span className="prof-sigla" aria-hidden="true">{p.sigla}</span>
                  <div>
                    <h3>{p.nome}</h3>
                    <p>{p.desc}</p>
                  </div>
                </div>
                <p className="prof-preco">{brl(p.precoMes)}<span>/mês por profissional</span></p>
                <div className="prof-qtd">
                  <button type="button" className="qtd-btn" aria-label={`Diminuir quantidade de ${p.nome}`} onClick={() => definirQtd(p.id, (qtds[p.id] || 0) - 1)}>−</button>
                  <input
                    type="number" min="0" max="50" step="1" inputMode="numeric"
                    value={qtds[p.id] || 0}
                    aria-label={`Quantidade de ${p.nome}`}
                    onChange={(e) => definirQtd(p.id, e.target.value)}
                  />
                  <button type="button" className="qtd-btn" aria-label={`Aumentar quantidade de ${p.nome}`} onClick={() => definirQtd(p.id, (qtds[p.id] || 0) + 1)}>+</button>
                </div>
                <p className="prof-subtotal">Subtotal/mês: <strong>{brl(p.precoMes * (qtds[p.id] || 0))}</strong></p>
              </article>
            ))}
          </div>
          <p className="aviso-preco">Valores de referência mensal por profissional (com encargos). O valor fechado é confirmado após visita e projeto.</p>
        </section>

        {/* Orçamento: soma final */}
        <section className="secao fundo-azul" id="orcamento">
          <p className="eyebrow centro claro">Orçamento final</p>
          <h2 className="centro claro">A soma de tudo, item a item</h2>

          <div className="orcamento-grade">
            <div className="orcamento-config revelar">
              <h3>Dados da obra</h3>
              <label htmlFor="tipoObra">Tipo de obra</label>
              <select id="tipoObra" value={tipoId} onChange={(e) => setTipoId(e.target.value)}>
                {TIPOS_OBRA.map((t) => (
                  <option key={t.id} value={t.id}>{t.nome} — R$ {t.custoM2.toLocaleString("pt-BR")}/m² de material</option>
                ))}
              </select>
              <label htmlFor="areaObra">Área da construção (m²)</label>
              <input
                type="number" id="areaObra" min="0" step="1" inputMode="numeric"
                value={area} onChange={(e) => setArea(e.target.value)}
              />
              <label htmlFor="prazoMeses">Período da equipe (meses)</label>
              <input
                type="number" id="prazoMeses" min="1" max="60" step="1" inputMode="numeric"
                value={meses} onChange={(e) => setMeses(e.target.value)}
              />
              <div className="form-acoes">
                <button type="button" className="btn btn-primario btn-largo" onClick={pedirWhats}>Pedir este orçamento pelo WhatsApp</button>
                <button type="button" className="btn btn-secundario btn-largo" onClick={copiarResumo}>Copiar resumo dos valores</button>
              </div>
              {aviso.texto && <p className={`form-aviso ${aviso.tipo}`} role="status" aria-live="polite">{aviso.texto}</p>}
              <p className="disclaimer">
                Estimativa simplificada: mão de obra da equipe pelo período informado +
                materiais estimados pela área. Não inclui terreno, impostos, taxas de
                aprovação nem itens fora do escopo — tudo detalhado na proposta final.
              </p>
            </div>

            <div className="resumo revelar" aria-live="polite">
              <h3>Resumo da contratação</h3>
              <table className="resumo-tabela">
                <thead>
                  <tr><th>Profissional</th><th>Qtd.</th><th>Preço/mês</th><th>Subtotal no período</th></tr>
                </thead>
                <tbody>
                  {calc.linhas.length ? calc.linhas.map((l) => (
                    <tr key={l.id}>
                      <td>{l.nome}</td><td>{l.qtd}</td><td>{brl(l.precoMes)}</td><td>{brl(l.subtotalPeriodo)}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan="4" className="resumo-vazio">Nenhum profissional selecionado — aumente a quantidade de pelo menos um.</td></tr>
                  )}
                </tbody>
              </table>
              <dl className="resumo-totais">
                <div><dt>Mão de obra da equipe ({calc.meses} meses)</dt><dd>{brl(calc.maoObra)}</dd></div>
                <div><dt>Materiais estimados ({calc.area.toLocaleString("pt-BR")} m²)</dt><dd>{brl(calc.materiais)}</dd></div>
                <div className="total-final"><dt>Valor final estimado</dt><dd>{brl(calc.total)}</dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* Obras */}
        <section className="secao" id="obras">
          <p className="eyebrow centro">Obras realizadas</p>
          <h2 className="centro">Exemplos do que construímos</h2>
          <div className="obras-grade">
            {OBRAS.map((o) => (
              <article className="obra revelar" key={o.titulo}>
                <Img src={o.src} fallback={o.fallback} alt={o.alt} loading="lazy" />
                <div><h3>{o.titulo}</h3><p>{o.detalhe}</p></div>
              </article>
            ))}
          </div>
        </section>

        {/* Depoimentos */}
        <section className="secao fundo-cinza" id="depoimentos">
          <p className="eyebrow centro">Depoimentos</p>
          <h2 className="centro">Quem construiu com a gente</h2>
          <div className="depo-grade">
            {DEPOIMENTOS.map((d) => (
              <blockquote className="depo revelar" key={d.autor}>
                <p className="estrelas" aria-label="Avaliação 5 de 5">★★★★★</p>
                <p>{d.texto}</p>
                <cite>{d.autor}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Contato */}
        <section className="secao" id="contato">
          <p className="eyebrow centro">Contato</p>
          <h2 className="centro">Vamos tirar sua obra do papel?</h2>
          <div className="contato-grade">
            <div className="contato-card revelar">
              <h3>WhatsApp</h3>
              <p>(11) 99999-9999<br />Seg a sex, 8h às 18h</p>
              <a className="btn btn-primario" href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20constru%C3%A7%C3%A3o." target="_blank" rel="noopener">Chamar no WhatsApp</a>
            </div>
            <div className="contato-card revelar">
              <h3>Escritório</h3>
              <p>Av. das Obras, 2000 — Centro<br />São Paulo/SP</p>
              <a className="btn btn-secundario" href="https://www.google.com/maps/search/?api=1&query=engenharia+civil+S%C3%A3o+Paulo" target="_blank" rel="noopener">Como chegar ↗</a>
            </div>
            <div className="contato-card revelar">
              <h3>Atendimento</h3>
              <p>contato@construaengenharia.com.br<br />Instagram: @construaengenharia</p>
              <a className="btn btn-secundario" href="https://www.instagram.com" target="_blank" rel="noopener">Seguir no Instagram ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <p><strong>Construa Engenharia</strong> — construção de casas e prédios com contratação transparente.</p>
        <p>© {new Date().getFullYear()} Construa Engenharia. Valores deste site são estimativas de referência.</p>
      </footer>
    </>
  );
}

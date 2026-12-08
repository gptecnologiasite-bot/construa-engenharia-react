# Construa Engenharia — React

Aplicativo em **React + Vite** de engenharia civil para construção de casas e
prédios, com **calculadora de orçamento por profissional**:

- Cada profissional tem seu próprio preço mensal (engenheiro, arquiteto, mestre
  de obras, pedreiro sênior, pedreiro, servente, eletricista, encanador, pintor,
  gesseiro e carpinteiro).
- Você ajusta a quantidade de cada um (+/−), o tipo de obra, a área (m²) e o
  período (meses).
- A soma dos subtotais de cada profissional + materiais estimados mostra o
  **valor final estimado**, com resumo pronto para WhatsApp ou copiar/colar.
- Botões de preset: “casa pequena”, “casa grande” e “prédio” montam a equipe.

## Personalizar preços e WhatsApp

Edite o topo do `src/App.jsx`:

- `PROFISSIONAIS` — nome, descrição, `precoMes` (preço mensal de cada um) e
  quantidade padrão. Para cadastrar uma pessoa específica (ex.: um pedreiro
  pelo nome, com o preço dele), adicione uma linha nessa lista.
- `WHATSAPP_NUMERO` — troque `5511999999999` pelo número real (DDI+DDD+número).
- `PRESETS` — equipes sugeridas dos botões.
- Nome da empresa, endereço e contatos ficam no `src/App.jsx` (dados de exemplo).

## Rodar e publicar

```powershell
npm install
npm run dev      # desenvolvimento (http://localhost:5173)
npm run build    # gera a versão final na pasta dist/
```

Publicado com GitHub + Vercel (push na `main` atualiza o site automaticamente).

## Como é a soma

- Subtotal no período = `preço/mês × quantidade × meses`
- Mão de obra = soma dos subtotais de todos os profissionais
- Materiais = `área (m²) × custo/m² do tipo de obra`
- **Valor final = mão de obra + materiais**

> Estimativa para simulação. O valor fechado sai após visita técnica e projeto.

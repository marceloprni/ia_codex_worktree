# Design System — Trainer

> Documento extraído visualmente da referência fornecida. Os valores de cor e dimensão marcados como **aproximados** devem ser validados contra os arquivos-fonte antes da implementação final. A referência analisada é uma landing page desktop de personal trainer, com navegação, hero, serviços, apresentação profissional, prova social, planos, transformações, FAQ e rodapé.

## 1. Visão geral do estilo visual

### Direção estética

O layout combina **editorial fitness premium** com uma linguagem digital limpa e direta. A interface evita a estética agressiva comum ao segmento (preto, vermelho e texturas pesadas) e constrói energia por meio do contraste entre verde-petróleo profundo, branco e lima fluorescente. O resultado é atlético sem parecer extremo, profissional sem se tornar corporativo e acessível sem perder autoridade.

- **Estética visual:** minimalismo esportivo contemporâneo, apoiado em fotografia lifestyle de academia, grandes áreas brancas e blocos geométricos arredondados.
- **Sensação transmitida:** energia, disciplina, proximidade e confiança. A cor lima comunica movimento e progresso; o verde-petróleo sustenta credibilidade.
- **Nível de sofisticação:** médio-alto. A sofisticação vem da contenção cromática, da escala generosa, do ritmo vertical e da composição assimétrica entre fotografia e conteúdo.
- **Contraste:** alto nos blocos estratégicos. Branco sobre verde-petróleo e lima sobre verde-petróleo concentram atenção; o restante usa cinzas suaves para reduzir ruído.
- **Hierarquia visual:** títulos grandes e pesados; CTAs compactos em lima; fotografias em escala dominante; textos explicativos curtos; informações secundárias em cinza.
- **Personalidade da marca:** motivadora, segura, humana, pragmática e orientada a resultados. A marca fala como um treinador experiente: direta, encorajadora e sem excesso de ornamentação.

### Assinaturas visuais do layout

1. Verde-petróleo escuro como campo institucional.
2. Lima elétrica como cor de performance e conversão.
3. Fotografias grandes com cantos arredondados e tratamento natural.
4. Botões em formato cápsula acompanhados, em alguns casos, por um botão circular com seta diagonal.
5. Tipografia sans-serif robusta e de baixo contraste, com títulos compactos.
6. Textos gigantes em baixa opacidade usados como textura nos blocos escuros.
7. Alternância entre seções arejadas e módulos densos de alto contraste.

### Princípios de composição

- Reservar a cor lima para ações, destaques numéricos e estados selecionados.
- Usar o verde-petróleo em poucos blocos grandes; não fragmentá-lo em muitos pequenos cards.
- Priorizar uma fotografia forte por seção, com pessoas em ação e contexto de treino real.
- Manter a maior parte da página branca para sustentar legibilidade e sensação premium.
- Repetir raios e alinhamentos, mas variar escala e proporção dos módulos conforme sua função.

---

## 2. Paleta de cores

Todos os HEX abaixo são **aproximados**, estimados visualmente a partir da captura.

| Token semântico | HEX aproximado | Onde usar | Função visual |
|---|---:|---|---|
| `color-bg-canvas` | `#FFFFFF` | Fundo geral da página, navegação, seções editoriais | Cria amplitude, limpeza e contraste com imagens e blocos escuros |
| `color-bg-subtle` | `#F5F5F4` | Cards neutros, FAQ, superfícies secundárias | Agrupa conteúdo sem adicionar peso visual |
| `color-bg-sage` | `#F0F3E9` | Cards alternados, plano claro, serviços | Variação orgânica associada a saúde e bem-estar |
| `color-brand-deep` | `#043E3A` | Hero, seção de missão, plano em destaque, rodapé | Base institucional, transmite estabilidade e autoridade |
| `color-brand-deep-hover` | `#07332F` | Hover/active de superfícies e botões escuros | Reforça resposta de interação sem mudar a identidade |
| `color-brand-accent` | `#A8FF00` | CTA primário, palavra de destaque, preço, ícones sociais | Energia, progresso, foco e conversão |
| `color-brand-accent-hover` | `#96E600` | Hover de CTAs lima | Feedback visível e consistente |
| `color-brand-accent-active` | `#82C900` | Active/pressed de CTAs lima | Confirma pressionamento |
| `color-text-primary` | `#191C1A` | Títulos, navegação, valores e textos de alta prioridade | Máxima legibilidade sobre fundos claros |
| `color-text-secondary` | `#59615D` | Parágrafos, descrições, metadados | Reduz hierarquia sem perder contraste |
| `color-text-muted` | `#7C837F` | Legendas, autoria, informações auxiliares | Informação terciária |
| `color-text-on-dark` | `#FFFFFF` | Títulos e textos prioritários em verde-petróleo | Contraste sobre superfícies escuras |
| `color-text-on-dark-muted` | `#C7D5D1` | Textos auxiliares e links no rodapé | Cria hierarquia no fundo escuro |
| `color-border-default` | `#DCE3DF` | Divisores, botões outline, controles de carrossel | Estrutura leve e discreta |
| `color-border-strong` | `#79817D` | Botões outline com maior contraste | Define affordance sem preenchimento |
| `color-overlay-dark` | `rgba(0, 35, 32, 0.42)` | Overlay sobre fotografias do hero | Garante leitura e integra imagem à marca |
| `color-decorative-dark` | `rgba(255, 255, 255, 0.08)` | Texto gigante decorativo sobre fundo escuro | Profundidade gráfica sem competir com o conteúdo |

### Cores de botões

- **Primário:** fundo `#A8FF00`, texto `#16312C`.
- **Primário sobre escuro:** fundo `#A8FF00`, texto `#12302B`.
- **Secundário escuro:** fundo `#191C1A` ou `#043E3A`, texto `#FFFFFF`.
- **Outline claro:** fundo transparente, texto `#24302C`, borda `#79817D`.
- **Ícone circular claro:** fundo `#FFFFFF`, ícone `#043E3A`.

### Estados visuais

| Estado | Cor sugerida | Aplicação |
|---|---:|---|
| Sucesso | `#2E8B57` | Confirmações de formulário e metas concluídas |
| Atenção | `#D99000` | Alertas não críticos |
| Erro | `#C23B32` | Validação de formulário |
| Informação | `#2F6F78` | Mensagens contextuais |
| Foco | `#A8FF00` com halo `rgba(168,255,0,.35)` | Contorno de navegação por teclado |
| Desabilitado | fundo `#E7EAE8`, texto `#9AA09D` | Ações indisponíveis |

> Os estados semânticos não aparecem de forma explícita na referência; são extensões recomendadas, harmonizadas com a paleta.

### Tokens CSS sugeridos

```css
:root {
  --color-bg-canvas: #ffffff;
  --color-bg-subtle: #f5f5f4;
  --color-bg-sage: #f0f3e9;
  --color-brand-deep: #043e3a;
  --color-brand-accent: #a8ff00;
  --color-text-primary: #191c1a;
  --color-text-secondary: #59615d;
  --color-text-muted: #7c837f;
  --color-text-on-dark: #ffffff;
  --color-border-default: #dce3df;
}
```

---

## 3. Tipografia

### Família tipográfica

A fonte exata não pode ser confirmada pela imagem. O desenho aparente é uma sans-serif geométrica/humanista, com `a` de dois andares, boa largura e pesos fortes. A recomendação mais próxima é:

```css
font-family: "Manrope", "Inter", "Geist", system-ui, -apple-system, sans-serif;
```

- **Preferencial:** Manrope, por combinar estrutura geométrica, curvas suaves e personalidade esportiva contemporânea.
- **Alternativas seguras:** Inter ou Geist.
- **Números de preços e métricas:** usar `font-variant-numeric: tabular-nums` quando houver comparação em colunas.

### Escala tipográfica responsiva

| Token / nível | Desktop | Tablet | Mobile | Peso | Line-height | Tracking | Uso recomendado |
|---|---:|---:|---:|---:|---:|---:|---|
| `display-hero` | 64 px | 52 px | 42 px | 750–800 | 1.02 | `-0.035em` | Título principal do hero |
| `display-metric` | 92 px | 76 px | 64 px | 750–800 | 0.95 | `-0.045em` | Números de alto impacto, como “14+” |
| `heading-1` | 48 px | 42 px | 34 px | 700–800 | 1.10 | `-0.03em` | Títulos de grandes seções |
| `heading-2` | 40 px | 34 px | 30 px | 700–750 | 1.12 | `-0.025em` | Títulos como planos, FAQ e depoimentos |
| `heading-3` | 28 px | 26 px | 24 px | 700 | 1.20 | `-0.015em` | Título interno de seção ou card amplo |
| `heading-4` | 21 px | 20 px | 19 px | 700 | 1.25 | `-0.01em` | Títulos de cards e acordeões |
| `body-lg` | 18 px | 18 px | 17 px | 400–500 | 1.55 | `0` | Texto introdutório, depoimento |
| `body-md` | 16 px | 16 px | 16 px | 400–500 | 1.55 | `0` | Parágrafos e descrições padrão |
| `body-sm` | 14 px | 14 px | 14 px | 400–600 | 1.50 | `0` | Informações auxiliares e listas |
| `label` | 14 px | 14 px | 13 px | 650–700 | 1.30 | `0` | Eyebrows em sentence case, labels de planos |
| `button` | 14 px | 14 px | 14 px | 650–700 | 1 | `-0.005em` | Botões e CTAs |
| `caption` | 12 px | 12 px | 12 px | 500–600 | 1.40 | `0.005em` | Badges, autoria e notas |

### Regras de uso

- Títulos devem ter entre 8 e 24 palavras e largura visual máxima de 12–16 caracteres em blocos de destaque.
- Parágrafos devem ficar entre `48ch` e `68ch`; no hero, limitar a cerca de `46ch`.
- Usar peso 750/800 para títulos, 600/700 para labels e 400/500 para leitura longa.
- Evitar caixa alta. A referência privilegia **sentence case**.
- A palavra em lima dentro do hero é uma assinatura específica; não repetir esse recurso em todos os títulos.
- Em fundo escuro, textos auxiliares nunca devem depender apenas de baixa opacidade; manter contraste mínimo WCAG AA.

### Implementação fluida sugerida

```css
.display-hero {
  font-size: clamp(2.625rem, 5vw, 4rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.035em;
}

.section-title {
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -0.03em;
}
```

---

## 4. Espaçamentos

### Unidade base

O layout trabalha majoritariamente com múltiplos de **8 px**, usando incrementos de 4 px para ajustes ópticos.

| Token | Valor | Uso típico |
|---|---:|---|
| `space-2xs` | 4 px | Ajustes entre ícone e detalhe |
| `space-xs` | 8 px | Ícone + texto, labels compactos |
| `space-sm` | 12 px | Título curto + metadado |
| `space-md` | 16 px | Elementos internos de cards |
| `space-lg` | 24 px | Título + parágrafo, grupos de formulário |
| `space-xl` | 32 px | Parágrafo + CTA, padding de cards compactos |
| `space-2xl` | 48 px | Colunas, blocos internos amplos |
| `space-3xl` | 64 px | Cabeçalho de seção + conteúdo |
| `space-4xl` | 96 px | Separação de seções em tablet |
| `space-5xl` | 128 px | Separação de seções em desktop |
| `space-6xl` | 160 px | Grandes respiros editoriais |

### Aplicações observadas

- **Entre seções:** 120–160 px em desktop; 88–112 px em tablet; 64–80 px em mobile.
- **Padding do container principal:** 32 px nas laterais em desktop compacto; 24 px em tablet; 20 px em mobile.
- **Padding de cards:** 32–40 px para cards de serviço e preço; 20–24 px para FAQ e cards compactos.
- **Gap entre colunas principais:** 64–80 px no bloco “Who I Am”; 24–32 px em grids de cards.
- **Título → texto:** 16–24 px.
- **Texto → CTA:** 28–32 px.
- **Título de seção → grade/conteúdo:** 48–64 px.
- **CTA composto → botão circular:** 8 px.
- **Largura máxima geral:** 1280 px.
- **Largura de leitura:** 560–680 px.

### Margens responsivas

| Breakpoint | Margem lateral mínima | Container |
|---|---:|---:|
| Desktop amplo, `≥ 1440 px` | 48–64 px | `max-width: 1280px` |
| Desktop, `1024–1439 px` | 32–40 px | largura fluida |
| Tablet, `768–1023 px` | 24–32 px | largura fluida |
| Mobile, `< 768 px` | 20 px | largura fluida |
| Mobile estreito, `< 375 px` | 16 px | largura fluida |

---

## 5. Grid e layout

### Estrutura-base

- **Grid principal:** 12 colunas em desktop, 8 em tablet e 4 em mobile.
- **Container:** `max-width: 1280px; margin-inline: auto`.
- **Gutters:** 24 px em desktop/tablet; 16 px em mobile.
- **Alinhamento dominante:** à esquerda. Centralização é reservada para o título de planos e do FAQ.
- **Ritmo:** seções em largura contida alternadas com faixas visuais que podem sangrar horizontalmente.

```text
Desktop — 12 colunas
┌──────────────────────── container 1280 px ────────────────────────┐
│  1  2  3  4  5  6 │ 7  8  9 10 11 12                           │
│      conteúdo       │          mídia / conteúdo                   │
└───────────────────────────────────────────────────────────────────┘
```

### Padrões por seção

- **Header:** logo à esquerda, navegação centralizada e CTA à direita; altura aproximada de 88–96 px.
- **Hero:** módulo único arredondado, conteúdo ocupando cerca de 5/12 colunas e imagem 7/12. Altura aproximada de 620 px; o texto fica verticalmente centralizado.
- **Serviços:** carrossel horizontal; cards com largura fixa aproximada de 310–330 px e o próximo item parcialmente visível para sinalizar continuidade.
- **Apresentação:** grid 5/12 + 7/12; foto vertical à esquerda e conteúdo à direita.
- **Missão/vídeo:** split 7/12 + 5/12, sem gap visível, formando uma única superfície arredondada.
- **Depoimento:** duas colunas equilibradas; texto à esquerda e composição de avatares à direita.
- **Planos:** três colunas iguais; o plano central usa fundo escuro e pequena elevação visual por badge.
- **Transformações:** galeria horizontal ampla, com cards que podem extrapolar o container para sugerir continuidade.
- **FAQ:** coluna única centralizada, largura aproximada de 740–820 px.
- **Footer:** quatro colunas, com marca/contato mais larga e formulário à direita.

### Comportamento responsivo

#### Desktop — `≥ 1024 px`

- Preservar composições em duas colunas e o hero lado a lado.
- Manter cards de preço em três colunas enquanto cada card tiver pelo menos 300 px.
- Carrosséis usam overflow horizontal controlado, setas alinhadas ao cabeçalho da seção.
- Elementos decorativos gigantes podem ficar parcialmente cortados por `overflow: hidden`.

#### Tablet — `768–1023 px`

- Header pode esconder links secundários em menu compacto.
- Hero mantém duas colunas até aproximadamente 900 px; abaixo disso, usar composição vertical.
- Blocos “Who I Am” e missão podem trabalhar em proporção 1:1 ou empilhar.
- Planos passam para duas colunas, com o terceiro card ocupando a próxima linha; preferencialmente, usar carrossel horizontal se a comparação simultânea não for essencial.
- Footer passa para duas colunas.

#### Mobile — `< 768 px`

- Layout de uma coluna; ordem: conteúdo principal antes de conteúdo complementar, exceto quando a imagem for necessária para contexto.
- Hero com altura automática, texto no topo e fotografia abaixo ou como fundo com recorte protegido; padding interno de 28–32 px.
- Títulos não devem exceder 42 px.
- Cards de serviço e transformação usam `scroll-snap-type: x mandatory`, ocupando 84–90% da largura útil.
- Planos empilhados; destacar o plano recomendado sem alterar a ordem semântica.
- FAQ em largura total.
- Footer em uma coluna; formulário por último.
- Áreas clicáveis mínimas de 44 × 44 px.

### Breakpoints recomendados

```css
/* mobile first */
@media (min-width: 48rem) { /* 768 px — tablet */ }
@media (min-width: 64rem) { /* 1024 px — desktop */ }
@media (min-width: 90rem) { /* 1440 px — desktop amplo */ }
```

### Regras práticas

- Não centralizar parágrafos longos; manter alinhamento à esquerda.
- Não esticar imagens sem preservar `object-fit: cover` e ponto focal no rosto/corpo.
- Em carrosséis, manter parte do próximo item visível e oferecer controles, gesto e teclado.
- Usar `clamp()` em títulos, padding de seções e gaps para transições mais suaves entre breakpoints.

---

## 6. Bordas e radius

### Escala de radius

| Token | Valor aproximado | Aplicação |
|---|---:|---|
| `radius-sm` | 8 px | Campos, itens do FAQ, pequenos badges |
| `radius-md` | 14 px | Imagens internas, controles compactos |
| `radius-lg` | 20 px | Cards de serviço e preços |
| `radius-xl` | 28 px | Hero, blocos de vídeo/missão, imagens grandes |
| `radius-pill` | 999 px | Botões, badges, avatares e controles circulares |

### Padrões observados

- **Hero:** 28–32 px.
- **Cards de serviço:** 18–20 px no container; imagem inferior acompanha o raio do card.
- **Cards de planos:** 20–24 px.
- **Botões:** cápsula completa, `999 px`.
- **Inputs e textarea do rodapé:** pouco arredondamento ou aparência de linha inferior; usar 0–8 px conforme o componente.
- **Imagens:** 20–28 px em módulos grandes e 16–20 px em cards.
- **Avatares:** 50%.
- **Bordas:** 1 px, raramente 1.5 px em botões outline.
- **Divisores:** 1 px em `#DCE3DF` ou branco com 10–14% de opacidade sobre fundo escuro.

### Regra de consistência

O raio deve acompanhar a escala do componente: superfícies grandes recebem raios maiores; controles pequenos recebem raios menores ou formato circular. Evitar aplicar o mesmo raio de 20 px a todos os elementos.

---

## 7. Sombras e profundidade

O layout é predominantemente **flat**. A profundidade vem de contraste cromático, sobreposição de imagem e diferença de escala — não de sombras visíveis.

### Sombras recomendadas

| Token | Valor | Uso |
|---|---|---|
| `shadow-none` | `none` | Padrão para cards e blocos editoriais |
| `shadow-control` | `0 2px 8px rgba(4, 62, 58, 0.10)` | Botões circulares sobre fotografias |
| `shadow-raised` | `0 12px 32px rgba(4, 35, 32, 0.10)` | Menu mobile, popover ou modal |
| `shadow-focus` | `0 0 0 4px rgba(168, 255, 0, 0.35)` | Foco de teclado |

### Tratamentos de profundidade

- **Overlay fotográfico:** gradiente ou camada verde-petróleo com 35–48% de opacidade no hero.
- **Gradiente:** preferir gradiente funcional, por exemplo `linear-gradient(90deg, rgba(0,49,45,.90) 0%, rgba(0,49,45,.64) 48%, rgba(0,0,0,.05) 78%)`.
- **Blur/glassmorphism:** não é parte da linguagem da referência; evitar.
- **Glow:** não usar, exceto halo de foco acessível.
- **Hover:** usar mudança de cor, borda e pequena translação; não adicionar sombras pesadas.

### Onde evitar sombras

- Cards de serviço, preços e FAQ.
- Blocos escuros grandes.
- Fotografias já enquadradas por radius.
- Elementos decorativos e avatares, salvo quando sobrepostos a fundo de contraste insuficiente.

---

## 8. Botões e CTAs

### Anatomia geral

- Altura padrão: 44–48 px.
- Altura grande: 52 px.
- Padding horizontal: 22–28 px.
- Ícone: 16–18 px.
- Gap entre texto e ícone: 8–10 px.
- Peso: 650–700.
- Radius: `999 px`.
- Transição: `160–200ms ease-out` em cor, borda e transform.

### Botão primário — lima

- **Fundo:** `#A8FF00`.
- **Texto:** `#15312C`.
- **Padding:** `14px 24px`.
- **Radius:** `999px`.
- **Hover:** fundo `#96E600`; `transform: translateY(-1px)`.
- **Active:** fundo `#82C900`; `transform: translateY(0) scale(.98)`.
- **Focus-visible:** outline de 2 px verde-petróleo e halo lima de 4 px.
- **Disabled:** fundo `#E7EAE8`, texto `#9AA09D`, sem transform.
- **Uso:** ação principal de conversão por seção, como “Book a class”, “Get to know me” e “Send message”.

### Botão secundário — outline

- **Fundo:** transparente.
- **Texto:** `#26332F` em superfície clara; branco em superfície escura.
- **Borda:** `1px solid #79817D` ou `rgba(255,255,255,.65)`.
- **Padding:** `13px 24px`.
- **Radius:** `999px`.
- **Hover:** fundo `#043E3A`, texto branco, borda `#043E3A`.
- **Active:** fundo `#07332F`.
- **Disabled:** borda `#DCE3DF`, texto `#9AA09D`.
- **Uso:** ações alternativas, planos não destacados e CTA do header.

### Botão circular de ícone

- **Dimensão:** 44 × 44 px; versão pequena 40 × 40 px.
- **Fundo:** branco ou verde-petróleo.
- **Ícone:** seta diagonal a 45°, 16 px.
- **Radius:** 50%.
- **Hover:** rotacionar ou deslocar o ícone no máximo 2 px, mantendo o círculo estável.
- **Uso:** complementar um CTA textual ou abrir conteúdo associado; nunca substituir texto quando a intenção não for evidente.

### Botão ghost/link

- **Fundo:** transparente.
- **Texto:** `#043E3A` ou branco em fundo escuro.
- **Padding:** 8 px 0.
- **Hover:** sublinhado de 1 px ou mudança para lima.
- **Uso:** navegação, links de apoio e ações de baixa prioridade.

### CTA composto

A referência frequentemente usa um botão cápsula ao lado de um botão circular. Implementar como um único grupo semântico:

```text
[ Book a class ] [ ↗ ]
```

- Gap: 8 px.
- Os dois controles devem apontar para a mesma ação ou ter rótulos acessíveis distintos.
- Se ambos executarem a mesma ação, preferir um único link visualmente composto para evitar duplicidade no foco.

---

## 9. Cards e blocos de conteúdo

### Card de serviço

- **Background:** alternar `#F5F5F4` e `#F0F3E9`.
- **Largura:** 310–330 px no carrossel desktop.
- **Padding superior/lateral:** 28–32 px.
- **Radius:** 20 px.
- **Borda:** nenhuma.
- **Sombra:** nenhuma.
- **Hierarquia:** título 20–21 px → descrição 14–16 px → imagem ampla.
- **Espaçamento:** 16 px entre título e descrição; 28–32 px antes da imagem.
- **Imagem:** proporção aproximada 4:3, encostada às bordas inferiores do card.
- **Ação:** botão circular sobreposto no canto inferior direito da imagem.
- **Hover:** imagem com `scale(1.02)` dentro de overflow oculto; título pode assumir verde-petróleo. Evitar elevar todo o card.

### Card de preço

- **Background:** neutro claro, sálvia clara ou verde-petróleo no plano recomendado.
- **Padding:** 36–40 px.
- **Radius:** 22–24 px.
- **Borda:** nenhuma; botão interno pode ser outline.
- **Sombra:** nenhuma.
- **Ícone:** círculo branco de 48–56 px.
- **Preço:** 48–52 px, peso 750–800; unidade em 14–16 px.
- **Badge:** cápsula lima sobre a borda superior do card central.
- **Conteúdo adicional:** lista de recursos deve ficar fora ou abaixo da superfície principal, mantendo alinhamento entre colunas.
- **Hover:** mudança discreta na borda do CTA; o plano recomendado permanece dominante sem salto de layout.

### FAQ / acordeão

- **Background:** `#F5F5F4`.
- **Padding:** 20–24 px.
- **Radius:** 8–10 px.
- **Gap vertical:** 12–16 px.
- **Título:** 18–20 px, peso 650–700.
- **Ícone:** plus/close de 18–20 px alinhado à direita.
- **Estado aberto:** mantém a mesma superfície e revela texto com 16–20 px de distância.
- **Interação:** toda a linha deve ser clicável; usar `button` com `aria-expanded` e `aria-controls`.

### Bloco institucional / missão

- **Composição:** fotografia e painel escuro formam um único bloco.
- **Radius externo:** 28 px.
- **Painel:** fundo verde-petróleo e padding de 56–72 px.
- **Título:** branco, 32–40 px.
- **Decoração:** tipografia gigante em branco com 6–8% de opacidade, cortada na base.
- **Sombra:** nenhuma.

### Regra de hierarquia interna

Cada card deve conter no máximo quatro níveis claros: ícone/label, título, descrição/dado e ação. Não adicionar bordas, badges ou sombras se não codificarem uma diferença real de estado ou prioridade.

---

## 10. Imagens, ícones e elementos visuais

### Fotografia

- **Direção:** pessoas reais em treino, coaching individual, preparação de alimentos e evolução corporal.
- **Iluminação:** natural ou de academia, com contraste moderado e tons de pele preservados.
- **Enquadramento:** plano médio e corpo inteiro; ação legível; espaço negativo para texto quando imagem e conteúdo compartilham o mesmo campo.
- **Tratamento:** cor natural nos blocos principais; preto e branco apenas em elementos secundários, como avatares de depoimentos.
- **Recorte:** `object-fit: cover`; definir `object-position` por imagem para proteger rostos, mãos e equipamentos.
- **Consistência:** evitar misturar fotografia editorial profissional com imagens de banco excessivamente posadas.

### Hero

- Usar imagem horizontal de alta resolução, idealmente acima de 1800 px de largura.
- Aplicar overlay verde-petróleo/gradiente apenas na área necessária para leitura.
- Manter o treinador como ponto focal à direita e conteúdo à esquerda.
- Em mobile, usar art direction com outro crop via `<picture>` para não cortar rosto e ombros.

### Antes e depois

- Usar pares com mesmo enquadramento, escala e iluminação sempre que possível.
- Cards aproximados de 400–430 × 320 px em desktop, radius de 20–24 px.
- Não usar filtros que alterem percepção corporal entre as comparações.
- Adicionar textos alternativos neutros e descritivos; não inferir condições médicas.

### Ícones

- **Estilo:** outline simples, traço de 1.5–2 px, terminais arredondados.
- **Tamanhos:** 16 px em botões; 20–24 px em listas; 28–32 px em contato; 48–56 px apenas em ícones ilustrativos de planos.
- **Cor:** verde-petróleo em fundo claro; lima ou branco em fundo escuro.
- **Bibliotecas adequadas:** Lucide, Phosphor ou ícones próprios com o mesmo peso de traço.
- Não misturar emojis e ícones vetoriais em produção; a referência usa símbolos ilustrativos nos planos, mas devem ser normalizados em uma única linguagem.

### Avatares

- Formato circular.
- Variação de 64–112 px conforme a hierarquia.
- Estado selecionado: fotografia colorida com anel de 3 px em lima.
- Estado inativo: preto e branco com contraste reduzido.
- Texto alternativo deve identificar a pessoa quando essa identidade for relevante.

### Mockups e vídeo

- O bloco de missão sugere mídia em vídeo por meio de um controle circular de pausa.
- Exibir poster estático de alta qualidade antes do carregamento.
- Controle play/pause de no mínimo 48 px, com rótulo acessível e contraste garantido.
- Respeitar `prefers-reduced-motion` e nunca iniciar áudio automaticamente.

### Elementos decorativos

- Tipografia gigante cortada (“GET STRONG”, “STRENGTH…”) em baixa opacidade.
- Linhas finas e pequenos traços podem separar autoria e citação.
- Quadriculado muito sutil pode estruturar a composição de avatares, usando `#F3F5F3`.
- Decoração deve ficar com `aria-hidden="true"` e não interferir na ordem de leitura.

### Gradientes e backgrounds especiais

- Gradientes são funcionais e escuros, usados para legibilidade sobre fotografia.
- Evitar gradientes multicoloridos, neon glow e glassmorphism.
- O fundo da página permanece branco; alternância visual deve vir de módulos, não de faixas coloridas em todas as seções.

---

## 11. Componentes auxiliares observados

### Header

- Altura: 88–96 px.
- Logo: aproximadamente 150 × 40 px.
- Links: 14–15 px, peso 550–600.
- Link ativo: sublinhado lima de 2 px, com offset de 8–10 px.
- Navegação desktop central; CTA à direita.
- No mobile, usar botão de menu de 44 px e painel com foco controlado.

### Controles de carrossel

- Círculos de 40–44 px.
- Fundo branco, borda `#DCE3DF`, ícone verde-petróleo.
- Estado desabilitado com opacidade de 40%, mas ainda distinguível.
- Expor rótulos como “Anterior” e “Próximo” para leitores de tela.

### Formulário do rodapé

- Labels de 12–14 px em branco suave.
- Inputs sobre fundo escuro com linha inferior `rgba(255,255,255,.12)`.
- Altura de campo: 48 px; textarea: 96–120 px.
- Texto digitado branco; placeholder com pelo menos 60% de opacidade.
- CTA lima alinhado à esquerda.
- Erros devem aparecer próximos ao campo, não apenas por cor.

### Lista de certificações/benefícios

- Ícone circular ou check de 16–18 px em verde-petróleo.
- Texto 14–16 px.
- Gap de 12–16 px entre itens.
- Evitar linhas divisórias; o espaçamento já estabelece o grupo.

---

## 12. Acessibilidade e comportamento

- Garantir contraste mínimo de 4.5:1 para texto normal e 3:1 para texto grande.
- Testar o lima sobre branco: a combinação não deve ser usada para texto pequeno. Sobre lima, usar texto verde-petróleo escuro.
- Todo foco interativo deve ser visível; não remover outline sem substituição equivalente.
- Áreas clicáveis mínimas de 44 × 44 px.
- Carrosséis devem funcionar com teclado, gesto e controles explícitos; não avançar automaticamente.
- Acordeões devem usar marcação semântica e atualizar `aria-expanded`.
- Fornecer `alt` descritivo para imagens informativas e `alt=""` para imagens puramente decorativas.
- Respeitar `prefers-reduced-motion: reduce`.
- Não transmitir estado apenas por cor; combinar cor, ícone e texto.
- Manter ordem do DOM coerente com a ordem visual em layouts responsivos.

---

## 13. Resumo de tokens para implementação

```css
:root {
  /* Colors */
  --bg-canvas: #fff;
  --bg-subtle: #f5f5f4;
  --bg-sage: #f0f3e9;
  --brand-deep: #043e3a;
  --brand-accent: #a8ff00;
  --text-primary: #191c1a;
  --text-secondary: #59615d;
  --text-muted: #7c837f;
  --border-default: #dce3df;

  /* Type */
  --font-sans: "Manrope", "Inter", "Geist", system-ui, sans-serif;
  --text-body: 1rem;
  --leading-body: 1.55;

  /* Spacing */
  --space-2xs: 0.25rem;
  --space-xs: 0.5rem;
  --space-sm: 0.75rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;
  --space-2xl: 3rem;
  --space-3xl: 4rem;
  --space-4xl: 6rem;
  --space-5xl: 8rem;

  /* Shape */
  --radius-sm: 0.5rem;
  --radius-md: 0.875rem;
  --radius-lg: 1.25rem;
  --radius-xl: 1.75rem;
  --radius-pill: 999px;

  /* Layout */
  --container-max: 80rem;
  --gutter-mobile: 1.25rem;
  --gutter-desktop: 2rem;

  /* Motion */
  --duration-fast: 160ms;
  --duration-base: 220ms;
  --ease-out: cubic-bezier(.2, .8, .2, 1);
}
```

### Critérios de fidelidade

Uma implementação fiel deve preservar, nesta ordem:

1. A proporção entre grandes áreas brancas e poucos blocos verde-petróleo.
2. O uso econômico do lima como cor de ação e progresso.
3. A escala dominante das fotografias e o recorte focado em pessoas.
4. A tipografia pesada, compacta e alinhada à esquerda.
5. Os cantos amplos, a ausência de sombras decorativas e o ritmo vertical generoso.
6. A responsividade dos carrosséis, grids de planos e blocos divididos.


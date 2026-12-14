---
name: react-seo
description: Audita e implementa SEO técnico em projetos React com base nas versões e na arquitetura reais do repositório. Use somente quando o usuário invocar explicitamente $react-seo.
metadata:
  short-description: SEO técnico compatível com React
---

# React SEO

Analise e melhore a indexação orgânica de um projeto React sem presumir framework, versão, estratégia de renderização ou biblioteca de metadados.

## Escopo e autorização

- Execute esta habilidade somente após invocação explícita por `$react-seo`.
- Trate o pedido de auditoria como somente leitura. Altere arquivos apenas quando o usuário também pedir implementação, correção ou melhoria.
- Preserve arquitetura, conteúdo, identidade visual e comportamento que não sejam necessários ao objetivo de SEO.
- Não adicione dependências, migre framework, habilite SSR/SSG ou troque o roteador sem necessidade demonstrada e sem respeitar o escopo autorizado.

## Descoberta obrigatória

Antes de propor ou editar:

1. Leia `package.json` e o lockfile para identificar versões instaladas de React, framework/build tool, roteador, gerenciador de metadados, renderização e scripts disponíveis. Considere a versão efetivamente resolvida quando ela divergir do intervalo declarado.
2. Leia configurações de build, TypeScript/JavaScript, deploy e hospedagem que influenciem URLs, base path, SSR, SSG, prerender, redirects, headers e geração de artefatos.
3. Mapeie toda a codebase relevante: entrypoints, layouts, páginas, rotas estáticas e dinâmicas, parâmetros, componentes compartilhados, conteúdo, assets públicos e endpoints que gerem páginas. Ignore dependências e artefatos gerados, como `node_modules`, `dist`, `build`, cobertura e resultados de testes.
4. Verifique também `index.html`, `robots.txt`, sitemap existente, manifest, canonicals, dados estruturados e configuração de domínio/URL pública. Não invente domínio, organização, perfis sociais, imagens, autoria, preços, avaliações ou outras informações comerciais ausentes.
5. Determine como cada URL recebe HTML e metadados: servidor, build/prerender ou apenas cliente. Registre limitações reais de rastreamento e compartilhamento social decorrentes dessa estratégia.

Não conclua a auditoria após examinar apenas a página inicial. Mantenha um inventário rota por rota e relacione componentes compartilhados aos impactos que se propagam entre páginas.

## Implementação

Escolha APIs compatíveis com as versões encontradas. Confirme assinaturas em documentação oficial quando houver dúvida de versão; não copie padrões de releases mais novas para um projeto antigo.

Priorize, conforme aplicável:

- título e description exclusivos e coerentes com a intenção de cada rota;
- canonical absoluto e consistente, robots por página, idioma, viewport e charset;
- Open Graph e Twitter/X Cards com URLs e imagens reais;
- hierarquia semântica, um propósito claro de `h1`, landmarks, links rastreáveis, textos alternativos úteis e conteúdo indexável;
- status e tratamento corretos para páginas inexistentes, redirects, parâmetros, filtros e conteúdo duplicado;
- JSON-LD válido e específico para o conteúdo visível, usando tipos Schema.org apropriados; não criar propriedades não comprovadas;
- `robots.txt` e sitemap cobrindo apenas URLs canônicas e indexáveis. Para rotas dinâmicas, derive URLs de uma fonte de dados real ou implemente uma integração de geração sustentável;
- SSR, SSG ou prerender somente quando suportado pela stack atual ou quando o usuário autorizar uma mudança arquitetural;
- Core Web Vitals: reduzir causas de LCP, INP e CLS em imagens, fontes, scripts, hidratação, carregamento de rotas e componentes compartilhados, evitando micro-otimizações sem evidência.

Centralize defaults e helpers quando isso reduzir inconsistências, mas permita sobrescritas por rota. Escape ou serialize JSON-LD com segurança e evite duplicar tags entre o HTML base e o gerenciador de metadados.

## Validação

Após implementar:

- execute os scripts existentes de lint, typecheck, testes e build relevantes;
- inspecione a saída final ou HTML servido de uma amostra representativa, incluindo rota inicial, rota interna, rota dinâmica e 404 quando existirem;
- valide sitemap, robots, canonicals, metatags e JSON-LD quanto a URLs, duplicatas, sintaxe e correspondência com o conteúdo;
- verifique que mudanças de performance não causaram regressões visuais ou funcionais;
- diferencie resultados medidos de previsões. Não prometa posição em buscadores nem melhoria de Core Web Vitals sem medição de campo.

## Entrega

Resuma a stack e versões detectadas, as páginas/rotas examinadas, as mudanças realizadas, a validação executada e limitações restantes. Destaque dados que o usuário ainda precisa fornecer, como domínio de produção ou imagem social, e riscos que exijam alteração arquitetural.

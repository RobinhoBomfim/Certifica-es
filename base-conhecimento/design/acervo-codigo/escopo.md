# Engenharia de escopo — RB Acervo Técnico

## Problema e proposta

O conhecimento técnico acumulado encontra-se distribuído em documentos, código, testes e projetos. Proposta: uma camada de navegação que permita descobrir, compreender, verificar a origem e compartilhar referências sem multiplicar arquivos.

### Usuários
- Iniciante: encontra um exercício por linguagem ou objetivo e aprende como rodá-lo.
- Pesquisador: consulta método, evidência, decisão e versão.
- Desenvolvedor: localiza arquivos, execução, testes e histórico.
- Mantenedor: classifica, documenta, revisa e organiza evoluções no GitHub.

## Escopo inicial (Sprint 0 — design)

| Requisito | Descrição |
|---|---|
| RF-01 | Catálogo de itens públicos com título, área, linguagem e finalidade |
| RF-02 | Busca e filtros por categoria, tecnologia e tipo de artefato |
| RF-03 | Detalhe com objetivo, instruções, arquivos, versão e limitações |
| RF-04 | Visualização do código por referência e caminho de origem |
| RF-05 | Acesso ao registro de testes e evidências, quando existentes |
| RF-06 | Compartilhamento de link canônico fixado à revisão escolhida |
| RF-07 | Estados de vazio, erro, indisponibilidade e origem removida |
| RF-08 | Orientação de contribuição: melhoria no arquivo original, não duplicação |

Não incluir neste ciclo: cadastro de visitantes, pagamentos, rankings, upload público, sincronização privada, execução de código arbitrário na interface, alteração de permissões ou deploy real.

## C4 — contexto e contêineres propostos

```mermaid
flowchart LR
 A[Visitante] --> B[Interface do acervo]
 B --> C[Catálogo público de metadados]
 C --> D[GitHub público: origem canônica]
 B --> E[Link para arquivo e commit]
 E --> D
 F[Mantenedor] --> G[Classificar e revisar]
 G --> D
 H[Materiais privados] -. Não integrar .-> G
```

### Contrato de dados do catálogo
ID estável; título; descrição; área; tecnologia; tipo; caminho relativo; referência de commit; status de evidência; link de testes quando disponível; classificação; última revisão. Links são construídos apenas com repositório, revisão e caminhos aprovados. Nenhum segredo ou conteúdo restrito aparece no catálogo público.

### Arquitetura de implementação futura
Front-end estático com catálogo JSON validado; GitHub como origem canônica; consultas públicas somente quando necessárias; se houver sincronização, limitá-la a repos e campos permitidos e tratar falhas. Sem serviço externo novo nesta fase. Nenhuma credencial do GitHub será exposta no navegador.

## Ciclo criativo e de engenharia

**Início — descobrir e estruturar:** briefing, problema, público, pesquisa, classificação de ativos, requisitos, critérios de aceite, arquitetura, jornada e wireframe. Gate: escopo e riscos revisados.

**Meio — criar e validar:** identidade visual, telas, estados, protótipo navegável, modelo de dados, backlog e testes. Gate: fluxo aprovado no Miro sem alegar implementação.

**Fim — registrar e evoluir:** homologação, commit, links fixos, checklist de privacidade e direitos, evidências, publicação autorizada (se aplicável), changelog e melhoria contínua. Gate: origem e tamanho do escopo verificados.

## Regras de segurança
Não duplicar fontes comerciais. Não indexar material privado. Não expor credenciais, dados de clientes, tokens ou contatos privados. Verificar licenças e autorizações antes de ampla reutilização. Compartilhar o link não concede direitos adicionais nem confirma que uma mensagem foi enviada.

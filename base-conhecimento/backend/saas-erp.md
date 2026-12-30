# Back-end: SaaS, ERP, estoque, PDV e dados multiempresa

## Mapa funcional

| Módulo | Responsabilidades e invariantes ilustrativos |
|---|---|
| Catálogo | Identificação, atributos, grupos, preço e disponibilidade |
| Estoque | Movimentações, entradas, saídas, ajustes e trilha de auditoria |
| PDV | Seleção, descontos autorizados, fechamento e reversão controlada |
| Caixa | Sessão, abertura, movimentos, conferência e fechamento |
| Etiquetas e leitura | Identidade do item, entrada validada, tratamento de falha |
| Relatórios | Período, filtros, unidades, reconciliação e transparência |
| Identidade | Conta, autenticação, membership, papéis e contexto |
| Administração SaaS | Associação, configuração e status sem exposição indevida dos dados operacionais |

## Isolamento multiempresa

Modele organizações separadas, vínculos de usuários e recursos pertencentes ao contexto autorizado. O servidor obtém a organização de uma identidade confiável; nunca autoriza com base apenas no identificador recebido da interface. Aplique controles adicionais no banco, por exemplo políticas RLS quando a plataforma suportar, e verifique os relacionamentos com chaves compostas e restrições adequadas.

O contexto de autorização precisa valer igualmente para listagens, buscas, detalhes, exportações, atualizações e tarefas assíncronas. Um painel de proprietário de SaaS não deve ter acesso silencioso aos registros operacionais privados de clientes.

## Operações críticas

- Registre alterações que exigem rastreabilidade, sem coletar dados em excesso.
- Valide estoque, preço e autorização em transação adequada, considerando concorrência.
- Modele estados e reversões; não apague registros apenas para corrigir histórico.
- Aplique idempotência quando eventos ou requisições puderem repetir.
- Migrações exigem revisão de dependências, backup, testes e plano de recuperação.

O [laboratório SQLite](../../lab/python-sql/) demonstra consultas com escopo e integridade referencial, não autenticação nem RLS real. Esta seção é estudo de arquitetura, não documentação interna de um sistema comercial.

# Roadmap de laboratórios — próximos estudos

Backlog proposto, não implementado. Conservar os quatro laboratórios existentes e evitar duplicar suas regras. Definir escopo, versão, README, casos válidos e inválidos, ordem de execução e evidência real de testes antes de declarar conclusão.

| Prioridade | Linguagem | Exercício e local sugerido | Casos mínimos de aceitação |
|---|---|---|---|
| P1 | JS | Evoluir `lab/javascript-commerce/` com interface de catálogo e revisão manual do pedido | Adicionar, remover, atualizar, carrinho vazio, preço em centavos, dados inesperados, teclado; sem envio real |
| P1 | TS | `lab/typescript-workflow/`: máquina de estados de um processo | Transição válida/inválida, estado terminal, compilação estrita, estado não reconhecido |
| P1 | Python | `lab/python-agent-triage/`: classificador por regras e encaminhamento simulado | Intenção conhecida/desconhecida, pedido não permitido, fallback, dados mínimos, duplicidade |
| P1 | SQL | Evoluir `lab/python-sql/` com transações e operações sob escopo | Referência cruzada rejeitada, rollback, duplicata, concorrência definida, consulta parametrizada |
| P2 | JS/TS | `lab/typescript-webhook/`: processamento de eventos sintéticos | Evento inválido, repetido, fora de ordem, falha temporária, assinatura simulada e sem segredo real |
| P2 | Python | Evoluir `lab/python-funnel/` com coortes e métricas financeiras agregadas | Denominador zero, coorte inconsistente, valores faltantes, custos negativos indevidos, cálculo rastreável |
| P2 | SQL | Exercício de RLS PostgreSQL em ambiente isolado (sem provisionar serviço) | Leitura/escrita próprias e de outra organização, papel sem autorização, exportação restrita, teste de políticas |
| P3 | JS/TS | Estudo de acessibilidade e recuperação de interface em protótipo local | Foco, teclado, contraste, layout 360/390 px, falha, recuperação e ausência de dados |
| P3 | Python | Avaliação de recuperação e grounding com coleção fictícia | Documento ausente, conflito, fonte identificada, não inventar informações; nenhum serviço pago |

## Regras

- P1/P2/P3: prioridade proposta, não prazo prometido.
- Não adicionar dependências externas sem propósito e documentação. Usar dados sintéticos e testes locais.
- Extensões de laboratórios existentes entram no mesmo diretório; um novo diretório exige objetivo distinto, prova de não duplicação e histórico.
- Uma simulação não certifica autenticação, RLS, integrações de produção ou decisões financeiras.
- Atualizar [estratégia](estrategia-de-testes.md), [índice](../README.md) e evidências após a execução, não antes.

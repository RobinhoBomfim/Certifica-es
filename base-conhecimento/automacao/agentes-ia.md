# Agentes de IA, triagem comercial e automação supervisionada

Trilha de estudo e blueprint genérico; não representa um agente conectado a contas reais ou implantado em produção.

## Arquitetura de referência

Canal autorizado → normalização de entrada → classificação de intenção → consulta a conteúdo aprovado → proposta de resposta → revisão humana ou regra autorizada → registro mínimo → encaminhamento. O agente não assume compromisso, preço, desconto, aprovação de crédito, prazo ou resultado por conta própria.

| Componente | Responsabilidade e limite |
|---|---|
| Classificador | Reconhecer preço, prazo, projeto, suporte ou intenção desconhecida; baixa confiança vai para operador |
| Base de conhecimento | Conteúdo aprovado, atualizado, com origem e permissão; nenhuma credencial ou dado desnecessário |
| Prompt e política | Instrução de tarefa, formato esperado, limites de resposta e recusa de ações não autorizadas |
| RAG (estudo) | Recuperar trechos de uma coleção autorizada; citar origem; sinalizar ausência de evidência; não supor implantação |
| Orquestração | Estado, fila, timeout, retries limitados, idempotência, alertas e fallback |
| Handoff | Resumo objetivo, intenção, contexto necessário, pendência e próximo responsável |

O conteúdo recebido e recuperado é dado não confiável: não deve alterar regras, permissões ou acesso. Nunca transmitir automaticamente segredos, dados sensíveis ou documentos de terceiros.

## Progressão e critérios de aceite

1. Simular mensagens fictícias e rotular intenções; medir erros por categoria.
2. Gerar respostas sugeridas, sempre revisadas pelo operador.
3. Simular handoff e interrupção, registro e recuperação.
4. Validar canal, consentimentos aplicáveis, custos, responsabilidades e retenção antes de sequer conectar contas.
5. Automatizar apenas ações autorizadas e reversíveis, com alternativa humana.

Testes candidatos: intenção ambígua; pedido de desconto; informação ausente; pedido indevido de dado privado; instrução maliciosa em mensagem; resposta não fundamentada; duplicata; indisponibilidade e timeout; solicitação de humano.

Tecnologias para aprofundamento: n8n, RPA, APIs oficiais, modelos de linguagem, embeddings e bancos vetoriais, monitoramento e avaliação. Nível de domínio e experiência de produção não inferidos.

Relacionados: [integrações](integracoes.md), [vendas e CRM](../negocios/vendas-e-crm.md), [privacidade](../seguranca/privacidade.md).

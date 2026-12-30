# Integrações, APIs, webhooks, WhatsApp e automação

Automatizar não é substituir indiscriminadamente uma decisão humana: primeiro delimite entrada, consentimento, regra, saída, exceção, responsável e critérios de interrupção.

## Matriz de integrações

| Canal | Modo inicial | Evolução possível |
|---|---|---|
| WhatsApp Business | Mensagem preparada, revisão e envio pelo usuário, atendimento humano | API oficial após validação, aprovação e custos conhecidos |
| CRM | Cadastro e atualização de etapas por responsável | Integração autorizada com dados minimizados |
| Pagamentos | Checkout externo e confirmação real de status | Webhook verificado e processamento idempotente |
| Banco de dados | Operação através do servidor/contexto autorizado | Eventos e rotinas auditáveis |
| IA / RPA | Assistência e revisão humana | Automação limitada, observada e reversível |

## Contrato de endpoint

Método e rota; entidade responsável; autenticação e escopo; formato da entrada; validação; saída; códigos de erro; efeitos, limites e logs. Segredos nunca fazem parte do cliente ou da amostra pública.

## Event delivery

1. Receber evento com limites de tamanho e tempo.
2. Autenticar origem e verificar assinatura conforme contrato do provedor.
3. Validar schema, identidade e escopo; verificar estado em fonte confiável quando necessário.
4. Atualizar em operação atômica e idempotente.
5. Registrar identificador, resultado e erro sem expor credenciais ou dados pessoais.
6. Tratar retries, expiração, duplicatas, desordem e falha permanente.

## Casos de teste simulados

Evento inválido; assinatura incorreta; evento duplicado; status desatualizado; entidade errada; erro temporário; revogação; retry; ausência de autorização. Use mocks e fixtures fictícias. Documente limites: simular um contrato não comprova uma integração real.

A configuração de plataformas externas, disparos e tratamento de dados reais dependem de confirmação e autorização.

Para um fluxo de triagem com IA, consulte [agentes supervisionados](agentes-ia.md). Para exercícios planejados de classificação e webhooks, veja [roadmap](../qa/roadmap-laboratorios.md).

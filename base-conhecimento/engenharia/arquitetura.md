# Engenharia e arquitetura de software

A arquitetura transforma requisitos em responsabilidades, contratos e decisões verificáveis. Antes de escolher framework, determine os fluxos, limites e dados.

## Camadas e responsabilidades

| Camada | Responsabilidade | Limite |
|---|---|---|
| Interface | Entrada, feedback, acessibilidade, tela e fluxo | Não confiar em preço, papel ou permissões enviados do cliente |
| Aplicação | Casos de uso, transações, orquestração | Não expor detalhes de infraestrutura sem necessidade |
| Domínio | Regras, invariantes, entidades e valores | Sem dependência obrigatória de UI ou rede |
| Persistência | Consultas, integridade, transações, autorização em profundidade | Escopo por contexto e parametrização |
| Integração | Contratos externos, erros, retries e idempotência | Segredos no servidor, validação independente |
| Observabilidade | Logs, métricas, alertas e rastreio | Redução de dados e sem credenciais em logs |

## Modelos C4

- Contexto: pessoas, sistema, fronteiras, dependências externas.
- Contêineres: interface, serviço, banco, workers e comunicação.
- Componentes: responsabilidade interna de cada contêiner.
- Código: funções e classes quando útil à manutenção.

Exemplo genérico de contexto:
```mermaid
flowchart LR
  User[Usuário] --> UI[Interface]
  UI --> API[API e casos de uso]
  API --> DB[(Banco de dados)]
  API --> EXT[Integrações autorizadas]
```

## Contratos e invariantes

Defina entrada permitida, saída, códigos de erro, efeitos colaterais, permissões, comportamento em concorrência e falha. Exemplos: estoque não negativo quando essa é a regra do domínio; pedidos reprocessados sem duplicação; dados de organização acessíveis somente ao contexto autorizado.

Documente AS-IS separado de TO-BE. Decisões relevantes registram contexto, alternativas, justificativa, consequência e evidência. Use [ADR](../modelos/adr.md). Antes da entrega, indique o que foi implementado, o que foi testado e o que ainda é proposta.

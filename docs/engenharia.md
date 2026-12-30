# Roteiro de engenharia de software

Use esta trilha para transformar uma ideia em um projeto verificável.

| Etapa | Entregável |
|---|---|
| Descoberta | Problema, público, restrições, evidência de demanda |
| Escopo | Objetivos, histórias de usuário, critérios de aceitação, fora de escopo |
| Arquitetura | Componentes, fluxos, dados, integrações, decisões e riscos |
| Implementação | Branch por mudança, código legível, validação de entrada |
| Testes | Casos normais, limites, erros, integração e regressão |
| Entrega | Revisão, ambiente de prévia, homologação, rollback documentado |
| Evolução | Changelog, métricas, backlog priorizado e manutenção |

## Template de decisão técnica

- Contexto e objetivo:
- Alternativas consideradas:
- Decisão e justificativa:
- Consequências e riscos:
- Evidência e teste:
- Data e responsável:

## Segurança e privacidade

Nunca versionar chaves, senhas, tokens, dados pessoais, configurações reais ou banco de produção. Use dados fictícios e variáveis de ambiente de exemplo. Revise o histórico Git antes de tornar um repositório privado em público; apagar o arquivo atual não apaga commits antigos. Valide autorização de uso e licenças de dependências e imagens. Separe laboratórios públicos de aplicações comerciais e trabalhos de clientes.

## Anti-duplicação

1. Procure repositórios e módulos existentes pelo objetivo e pela funcionalidade.
2. Compare README, interface, testes, dependências e histórico de versões.
3. Se o módulo já existe, abra uma melhoria ou documentação no local original.
4. Ao migrar arquivos, compare hashes SHA-256 e não republique cópias idênticas; conserve o histórico original.
5. Registre a origem e a decisão. Não copie segredos nem dados de clientes para o laboratório.

## Critério de pronto

- [ ] Escopo e limites explícitos
- [ ] Testes executados com resultado registrado
- [ ] Documentação de execução e uso
- [ ] Nenhum dado real ou segredo
- [ ] Licença/autorização de publicação revisada
- [ ] Mudança revisada e sem duplicação

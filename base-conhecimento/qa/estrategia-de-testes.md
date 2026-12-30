# Qualidade, testes e homologação

A qualidade depende de evidência, não apenas de uma lista de tarefas. Separe teste planejado, executado e resultado observado.

| Tipo | Verifica | Exemplo |
|---|---|---|
| Unitário | Regra isolada | Cálculo, validação, estado inválido |
| Integração | Comunicação entre módulos | Persistência e contrato de API simulada |
| End-to-end | Jornada funcional | Busca, seleção, revisão e confirmação |
| Segurança | Limites e autorização | Acesso de outra organização, entrada inválida |
| Regressão | Comportamentos existentes | Fluxos afetados por mudança |
| Interface | Layout, teclado, acessibilidade | 360/390 px, desktop, navegação e foco |
| Desempenho | Latência, uso de recursos, carga | Cenário e limiares documentados |
| Recuperação | Resiliência e consistência | Backup, conflito, retry e restauração |

## Matriz de cenários

Caso normal; entradas vazias; limites; duplicidade; estado não autorizado; falha de rede; resposta lenta; evento fora de ordem; retorno após reload; rollback. Para cada teste, estabeleça pré-condição, passos, resultado esperado, evidência observada, versão e status.

## Gate de homologação

- Testes relevantes executados, sem ocultar falhas.
- Escopo, ambiente, versões e restrições explícitos.
- Nenhum incidente de segurança conhecido sem tratamento aprovado.
- Responsável autorizado valida fluxo com dados aprovados.
- Plano de recuperação e pendências registradas.

Os 21 testes dos laboratórios públicos foram executados e aprovados no registro inicial de 29/12/2026. Consulte [evidência original](../../docs/testes.md). A presente documentação por si só não executa testes adicionais nem certifica sistemas privados. Modelo: [matriz](../modelos/matriz-testes.csv).

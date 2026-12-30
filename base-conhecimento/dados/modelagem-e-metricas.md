# Modelagem de dados, indicadores e análise

Comece com entidades, finalidade e relacionamento. Colete apenas campos necessários. Diferencie identificador, descrição, unidade, período, origem e registro de auditoria.

## Modelagem

- Chaves primárias identificam registros; chaves estrangeiras preservam integridade.
- Restrições expressam regras de domínio, por exemplo quantidade inteira positiva.
- Consultas parametrizadas evitam interpolar entradas em SQL.
- Índices devem ser justificados pelo padrão de consultas e medidos.
- Valores monetários exigem representação precisa (centavos inteiros ou decimal apropriado).
- Estado e eventos precisam de invariantes, timestamps e regras de transação.

## Indicadores ilustrativos

| Indicador | Fórmula ou definição | Cuidados |
|---|---|---|
| Conversão de etapa | Contagem seguinte / contagem anterior × 100 | Mesma coorte; não calcular se denominador for zero |
| Tempo de atendimento | Momento final menos inicial | Unidade, fuso e método de medição |
| Sessões registradas | Contagem de eventos válidos | Duplicatas e período |
| Ticket médio | Total de valores válidos / contagem de pedidos | Definir cancelamentos e devoluções |
| Acurácia de estoque | Itens conciliados / itens auditados | Método de contagem e abrangência |

Um dashboard vazio deve indicar ausência de dados, não inventar atividade. A comparação entre períodos exige janelas equivalentes e critérios claros. Diferencie observação, correlação e causalidade.

Exercícios públicos: [funil](../../lab/python-funnel/), [SQL](../../lab/python-sql/) e [atividade](../../lab/javascript-activity/). Use apenas registros sintéticos no repositório.

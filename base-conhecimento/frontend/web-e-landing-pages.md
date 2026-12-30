# Web, landing pages, portfólio e vitrines digitais

## Diferença de escopo

| Tipo | Objetivo | Fluxo principal |
|---|---|---|
| Landing page | Converter uma campanha ou intenção específica | Mensagem, evidência, CTA |
| Site institucional | Apresentar profissional, empresa e serviços | Exploração e contato |
| Portfólio | Demonstrar trajetória e projetos com evidências | Descobrir trabalhos e competências |
| Vitrine digital | Organizar intenção de pedido ou consulta | Catálogo, busca, seleção, revisão |
| Aplicação web | Executar tarefas de forma recorrente | Estado, dados, permissões e ações |

## Implementação

1. Defina problema, público, CTA e critérios de aceite.
2. Organize a estrutura semântica em HTML; use CSS responsivo e componentes reutilizáveis.
3. Modele estado e regras de interface: vazio, carregando, erro, sucesso, revisão.
4. Utilize JavaScript para funcionalidades reais e mantenha entradas validadas.
5. Formulários exigem rótulos, feedback, validação e caminho acessível por teclado.
6. Teste 360 px, 390 px, tablet e desktop; verifique zoom, contraste e navegação.
7. Revise títulos, meta descriptions, links, imagem de compartilhamento, conteúdo textual e indexação de páginas públicas. Prévia restrita não deve ser indexada.
8. Meça desempenho com imagens dimensionadas, carregamento responsável, tamanho de scripts e latência — registre ferramenta, condições e data.
9. Homologue conteúdo, canais reais e permissões antes do deploy.

## Fluxo de vitrine

Catálogo → filtro/busca → seleção → revisão de itens e total → ação voluntária no canal permitido → confirmação real pelo operador. A vitrine não afirma que enviou mensagem ou reservou estoque se apenas montou o resumo. Valores finais e disponibilidade exigem validação.

Veja [laboratório de carrinho](../../lab/javascript-commerce/) para regras em centavos e testes. Veja [integrações](../automacao/integracoes.md) para fronteiras externas.

## Implementação didática da vitrine: extensão, não duplicação

A camada visual pode consumir um catálogo fictício validado, usar as regras do laboratório existente, permitir adicionar/remover/editar quantidades e renderizar textos sem interpretar conteúdo externo como HTML. O resumo é prévia, não reserva nem confirmação de pedido. A ação de contato só é habilitada com canal aprovado; o fluxo didático deve simular a saída sem enviar mensagem. Trate valores em centavos; não mantenha duas fontes de catálogo divergentes.

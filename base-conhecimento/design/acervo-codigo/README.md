# RB Acervo Técnico — blueprint de engenharia e experiência

**Data:** 30/12/2026  
**Estado:** proposta de escopo e protótipo de navegação para homologação. Não é uma aplicação publicada.  
**Fonte canônica:** [repositório público de estudos](https://github.com/RobinhoBomfim/Certifica-es), revisão 4ae340e335e306bc8aa8ab4ae8e9683d4c4f338a.

## Finalidade

Projetar uma experiência de consulta e compartilhamento de códigos, pesquisas e documentação que preserve a organização e rastreabilidade do GitHub. Não duplicar fontes: apresentar metadados, resumos, evidências e links canônicos.

## Entregáveis

- [Escopo de engenharia e arquitetura](escopo.md)
- [Jornada e storyboard](jornada.md)
- [Backlog e critérios de homologação](criterios-de-aceite.md)

Os exemplos são laboratórios públicos existentes, não fontes privadas de clientes ou produtos. As telas são propostas, sem API, autenticação, pagamentos ou deploy. O usuário deve escolher o material que deseja consultar e compartilhar um link para a revisão localizada. A licença de reutilização ainda precisa ser definida; o compartilhamento de URL não altera permissões nem concede direitos adicionais de uso.

## Prévia navegável local

- [protótipo HTML](prototipo.html) — abra o arquivo baixado em um navegador para navegar pela demonstração. Busca e filtro são locais; o detalhe demonstrativo usa o laboratório de carrinho. Os outros laboratórios direcionam ao GitHub. Nenhuma API, credencial, envio externo, conta ou publicação de site foi configurada. A cópia do link utiliza a área de transferência somente quando autorizada pelo navegador.
- O blueprint possui um desenho equivalente em frames editáveis do Miro. A organização atual não dispõe dos widgets premium de jornada e prototipagem; por isso as telas do quadro são desenhos estáticos, não links de navegação entre telas. O HTML é o protótipo de navegação local.

## Validação desta entrega

- HTML analisado estruturalmente: identificadores únicos, âncoras e destinos GitHub conferidos com a árvore da revisão de referência.
- JavaScript aprovado na verificação de sintaxe local (`node --check`).
- Homologação visual e testes de interação em navegador (360/390 px e desktop) pendentes: o ambiente local não disponibilizou um navegador executável. Não equivale à validação dos 21 testes anteriores dos laboratórios.

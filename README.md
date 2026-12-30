# Base de conhecimento, trilhas de estudo e laboratório — Robinho Bomfim

Material público de consulta para quem está começando em tecnologia, gestão e desenvolvimento de software. Os exemplos são independentes, pedagógicos e usam dados fictícios: não são o código de produtos comerciais nem de clientes.

## Acervo técnico e profissional

Acesse o [índice da base de conhecimento](base-conhecimento/README.md): trajetória, serviços, categorias de projetos, linguagens, ferramentas, arquitetura, desenvolvimento, testes, pesquisa, processos, educação, modelos e governança de registro.

A prioridade deste acervo é organização, estruturação, armazenagem e documentação. O [histórico de mudanças](CHANGELOG.md) registra a evolução sem duplicar fontes existentes.

## Frentes

| Trilha | Tecnologia | O que demonstra |
|---|---|---|
| [Vitrine e carrinho](lab/javascript-commerce/) | JavaScript | Catálogo, quantidades, subtotal em centavos e revisão do pedido |
| [Funil comercial](lab/python-funnel/) | Python | Indicadores de conversão com dados agregados e validação |
| [Dados por organização](lab/python-sql/) | Python / SQLite | Chaves compostas e consultas parametrizadas por contexto |
| [Diário de atividade](lab/javascript-activity/) | JavaScript | Registro e resumo de atividades, sem recomendações médicas |
| [Engenharia](docs/engenharia.md) | Markdown | Pesquisa, escopo, arquitetura, testes, entrega e prevenção de duplicação |
| [Pesquisa](docs/pesquisa.md) | Markdown | Método replicável de pesquisa com registro de fontes e evidências |

## Como executar

Requisitos: Node.js 20+ e Python 3.10+; sem dependências de terceiros. Na raiz do repositório:

```sh
node --test lab/javascript-commerce/cart.test.mjs lab/javascript-activity/activity.test.mjs
python3 -m unittest discover -s lab/python-funnel -p 'test_*.py'
python3 -m unittest discover -s lab/python-sql -p 'test_*.py'
```

Cada laboratório contém instruções e casos de uso. Nenhum exige credenciais, serviços pagos ou configuração de produção.

## Contribuindo

Abra uma issue com o objetivo, contexto, passos para reproduzir e resultado esperado. Evite incluir dados pessoais, segredos, código proprietário ou materiais de terceiros. Procure primeiro por uma trilha existente; proponha melhoria nela em vez de duplicar a solução.

## Publicação e uso

Este repositório é público para consulta e estudo. A licença de reutilização e redistribuição ainda será definida pelo mantenedor. Materiais privados mantêm seu destino e suas permissões. Não use os exemplos em produção sem revisar segurança, requisitos e autorização de uso.

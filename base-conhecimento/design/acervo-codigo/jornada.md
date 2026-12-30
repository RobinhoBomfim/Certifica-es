# Jornada criativa e experiência do visitante

## Storyboard de ponta a ponta

```mermaid
flowchart LR
 A[1. Explorar] --> B[2. Entender projeto]
 B --> C[3. Ver código e testes]
 C --> D[4. Compartilhar referência]
 D --> E[5. Retornar e sugerir melhoria]
 B -. voltar .-> A
 C -. voltar .-> B
 D -. voltar .-> C
```

| Fase | Tela / ação | Pergunta do usuário | Resposta da interface | Evidência |
|---|---|---|---|---|
| Início | Explorar acervo | O que existe para o meu objetivo? | Busca, categorias, tecnologias e cards | Catálogo real de itens públicos |
| Início | Detalhe do laboratório | Para que serve? | Objetivo, tecnologia, execução, estado e limitações | README canônico |
| Meio | Código e testes | Consigo entender e verificar? | Arquivos e trecho, comando, registro de verificação | Arquivo em commit e relatório de testes |
| Fim | Compartilhar | Como referenciar a versão certa? | Link permanente, origem, opção copiar ou abrir | URL do repositório/commit |
| Fim | Retorno | Como melhorar ou corrigir? | Voltar, consultar contribuição e abrir issue quando permitido | Processo de revisão, sem sobrescrita direta |

## Estados necessários
Sem resultados: sugerir remover filtro; revisão indisponível: informar falha e oferecer retorno ao índice, sem trocar a versão silenciosamente; sem testes: mostrar evidência não registrada; acesso privado: não apresentar o conteúdo; compartilhamento: mostrar URL e não confirmar envio externo.

## Exemplo real de referência
Laboratório Vitrine e Carrinho — JavaScript, 6 testes locais registrados na validação de 29/12/2026.
- Documentação: https://github.com/RobinhoBomfim/Certifica-es/tree/4ae340e335e306bc8aa8ab4ae8e9683d4c4f338a/lab/javascript-commerce
- Código: https://github.com/RobinhoBomfim/Certifica-es/blob/4ae340e335e306bc8aa8ab4ae8e9683d4c4f338a/lab/javascript-commerce/cart.mjs
- Evidência: https://github.com/RobinhoBomfim/Certifica-es/blob/4ae340e335e306bc8aa8ab4ae8e9683d4c4f338a/docs/testes.md

A referência fixa preserva a versão consultada, mesmo após avanços da branch principal. A revisão e o caminho também devem ser visíveis nas telas, para que o visitante saiba exatamente o que está referenciando.

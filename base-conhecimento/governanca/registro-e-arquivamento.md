# Governança do acervo: organização, armazenagem e registro

**Finalidade atual:** organizar, preservar e documentar conhecimento e trabalho técnico. Monetização e novas publicações comerciais não fazem parte desta fase.

## Classificação

| Classe | Destino | Exemplos |
|---|---|---|
| Público | Base educacional pública | Tutoriais originais, exemplos fictícios, modelos vazios, conceitos |
| Privado | Repositório canônico autorizado | Código de produto, escopo real, planos internos, resultados de teste detalhados |
| Restrito | Armazenamento adequado e acesso limitado | Dados pessoais, clientes, contratos, credenciais, prévias privadas, documentos sensíveis |

Não usar Git como cofre de segredos. Antes de migrar qualquer arquivo, verifique identidade, propriedade, classificação, conteúdo e histórico.

## Fluxo de entrada

1. Definir ID, projeto, área, linguagem e finalidade.
2. Localizar o repositório canônico e pesquisar arquivos/funcionalidades existentes.
3. Comparar conteúdo e hash (SHA-256 para artefatos; Git para versões) e revisar alterações.
4. Se idêntico, registrar referência; não criar cópia.
5. Se evolução válida, atualizar arquivo ou branch, preservando histórico.
6. Se novo, adicionar no local adequado com README, origem, dependências, teste e limitações.
7. Verificar permissões, dados e direitos antes de publicar.
8. Conferir commit remoto e registrar evidência; não afirmar conclusão se a publicação falhar.

## Documentação mínima de cada entrega

README, escopo, arquitetura, decisões, instruções de execução, testes, ambiente, versões, pendências, responsável e data. Quando aplicável, inclua mapa de dados e política de acesso. Para um trecho de estudo, use registro curto e link para fonte canônica.

## Continuidade

Atualize a base ao concluir uma etapa, pesquisa, teste ou decisão significativa. Atualize o índice e changelog; não mantenha duas versões ativas em caminhos diferentes com a mesma finalidade. Preserve projetos privados e não mude ambientes sem autorização. Modelo: [registro de artefato](../modelos/artefato.md).

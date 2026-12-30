# DevOps, Git, versionamento e entrega

## Convenção de trabalho

Mantenha um repositório canônico por projeto; branches por mudança; commits pequenos com mensagens informativas; pull request com escopo e riscos. Preserve a branch estável. Não use force push, exclusão de histórico ou alteração de produção sem autorização explícita.

```text
main (estável)
  └── feature/ajuste
        ├── código
        ├── testes
        └── documentação
```

## Pipeline de qualidade

Instalar dependências conforme lockfile; executar formatação/lint; validar tipos quando aplicável; rodar testes; construir artefato; inspecionar resultado; homologar em ambiente de prévia. Registre a identificação real do workflow e commit quando a verificação ocorrer.

## Entrega e continuidade

1. Registrar estado inicial, versão e escopo.
2. Confirmar ambiente e restrições.
3. Fazer mudanças isoladas e revisáveis.
4. Verificar CI, testes e conteúdo afetado.
5. Gerar release ou artefato somente se necessário.
6. Fazer prévia, homologar e obter aprovação de publicação.
7. Documentar rollback, recuperação, changelog e pendências.

Um ZIP de código deve ter origem e hash; quando houver histórico Git, prefira o histórico canônico ao empilhamento de versões zipadas. O repositório não é destino indiscriminado de fotos, dados de produção ou backups com segredos.

## Trilha de infraestrutura e escalabilidade (a aprofundar)

- VPS e Docker: desenho de ambientes isolados, imagem reproduzível, configuração de exemplo, observação de recursos e procedimento de restauração.
- Filas e cache: definir idempotência, expiração, invalidação, ordenação, retentativas, fila de falhas e comportamento sob indisponibilidade.
- Observabilidade: latência por cenário, taxa de erro, volume, limites, alertas e redução de dados em logs.
- FinOps: estimar custos, estabelecer limite aprovado antes de provisionar e medir consumo; separar custo previsto de faturamento real.

São tópicos de estudo e arquitetura, não infraestrutura provisionada nem teste de carga aprovado.

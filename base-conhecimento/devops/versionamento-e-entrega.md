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

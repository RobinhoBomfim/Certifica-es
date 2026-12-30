# Segurança, privacidade e governança de acesso

## Camadas de controle

- Autenticação: verificar identidade, sessão e MFA quando adequado.
- Autorização: verificar ação, papel, contexto e recurso em cada operação protegida.
- Isolamento: restringir leitura e escrita por organização ou titular conforme requisito.
- Validação: entradas, formatos, tamanhos, limites e contratos.
- Segredos: variáveis de ambiente no servidor ou mecanismo próprio; nunca publicar valores reais.
- Registro: eventos necessários para suporte e auditoria, sem expor credenciais.
- Recuperação: backup, restauração testada e tratamento de incidentes.

## Registro de dados

Identifique propósito, categoria, responsável, acesso, período de retenção e procedimento de exclusão. Revise privacidade aplicável antes de coletar dados de clientes, pacientes, estudantes ou operações financeiras. Não misture ambientes de teste com dados reais.

## Antes de tornar material público

- Confirmar propriedade/autorização de uso.
- Revisar arquivos atuais e histórico por segredos; remover de um commit não resolve o histórico.
- Conferir licenças, imagens, documentos, código de terceiros.
- Remover identificadores privados, prévias restritas, contatos, dados de clientes e fornecedores.
- Trocar amostras por dados fictícios e validar links.
- Classificar como público, privado ou restrito, preservando permissões.

Se encontrar possível credencial versionada, interrompa a publicação; avalie revogação, rotação e histórico com o responsável. Esta documentação não substitui análise jurídica ou auditoria profissional.

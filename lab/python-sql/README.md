# Laboratório: dados por organização

Exemplo SQLite de chaves compostas e consulta parametrizada por organização. Os testes demonstram escopo de consultas e integridade referencial.

```sh
python3 -m unittest discover -s . -p 'test_*.py'
```

Este laboratório NÃO implementa autenticação, autorização ou row-level security (RLS). Uma aplicação de produção deve obter a organização da identidade autenticada e aplicar controles independentes no banco, como políticas RLS, e no servidor. Nunca confie no identificador recebido diretamente do cliente.

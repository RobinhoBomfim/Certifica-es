# Laboratório: métricas de funil

Calcula conversão entre etapas sucessivas de uma única coorte com valores agregados fictícios. Não armazena registros pessoais nem atribui decisões de crédito.

```sh
python3 -m unittest discover -s . -p 'test_*.py'
```

```py
from funnel import conversion_counts
print(conversion_counts([("Entrada", 100), ("Qualificado", 40), ("Venda", 8)]))
```

Se as etapas não forem sequenciais ou medirem coortes diferentes, não interprete a razão como conversão.

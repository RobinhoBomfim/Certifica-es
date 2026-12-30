# Laboratório: diário de atividades

Exemplo didático de resumo de registros: sessões, dias distintos e minutos acumulados. Não prescreve exercícios, define metas, recomenda alimentação ou avalia saúde.

```sh
node --test activity.test.mjs
```

```js
import { summarizeActivity } from './activity.mjs';
console.log(summarizeActivity([{ id: 'demo', type: 'walk', minutes: 20, date: '2026-01-02' }]));
```

Use somente dados fictícios em testes públicos.

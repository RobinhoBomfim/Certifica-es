# Laboratório: vitrine e revisão do carrinho

Módulo JavaScript para estudar precificação em centavos, validação de catálogo, quantidades e mensagem de pedido.

```sh
node --test cart.test.mjs
```

```js
import { reviewCart, orderText } from './cart.mjs';
const cart = reviewCart([{ id: 'a', name: 'Amostra fictícia', cents: 1500 }], [{ id: 'a', quantity: 2 }]);
console.log(orderText(cart));
```

Este módulo não processa pagamento, não inclui WhatsApp real, não mantém estoque e não representa um servidor confiável. Em produção, valide preços e disponibilidade novamente no servidor antes de aceitar um pedido.

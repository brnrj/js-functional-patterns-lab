# Cangaceiro JavaScript — Laboratório de Padrões

Projeto de estudos em JavaScript com implementações práticas de padrões de projeto, programação funcional e técnicas assíncronas. O código acompanha os exercícios e exemplos da coleção [**Cangaceiro JavaScript**](https://cangaceirojavascript.com.br/), de [Flávio Almeida](https://github.com/flaviohenriquealmeida).

> *"Adentre o sertão do JavaScript e aplique padrões de projetos para sobreviver durante sua caminhada."*
> — _Cangaceiro JavaScript: uma aventura no sertão da programação_

## Sobre o livro

Este repositório é um laboratório hands-on inspirado nos dois volumes da coleção publicada pela [Casa do Código](https://www.casadocodigo.com.br/products/colecao-cangaceiro-javascript):

| Volume | Título | Foco |
|--------|--------|------|
| 1 | [Cangaceiro JavaScript: uma aventura no sertão da programação](https://www.casadocodigo.com.br/products/livro-cangaceiro-javascript) | ES5–ES8, OOP, funcional, decorators, memoize, trampoline, Webpack |
| 2 | [O retorno do cangaceiro JavaScript](https://www.casadocodigo.com.br/products/livro-retorno-cangaceiro-javascript) | Programação funcional, operadores, Maybe, composição, retry, eventos |

A aplicação principal simula a consulta de **notas fiscais** — o mesmo domínio usado no livro para demonstrar padrões em um contexto real.

## Padrões implementados

### Decorator

Encapsula comportamentos transversais (log, medição de tempo) sem alterar a classe original.

- Utilitário genérico de decoração: `public/app/utils/decorate.js`
- Decorators concretos: `public/app/models/decorators.js`
- Exemplo com a classe `Person`: `public/app/models/person.js`
- Demo isolada: `public/decorator.html`

```javascript
decorate(Person, {
    speak: [inspectMethod({ excludeReturn: true }), logExecutionTime],
    getFullName: [logExecutionTime],
});
```

### Memoize

Cacheia resultados de funções puras (ou chamadas a API) para evitar recomputação.

- Demo: `public/memoize.html`
- Exemplos: soma memoizada, fatorial recursivo e fetch de notas fiscais com cache

### Trampoline

Simula tail call optimization em JavaScript, evitando estouro de pilha em recursões profundas.

- Demo: `public/trampoline.html`
- Exemplos: countdown e fatorial de números grandes (ex.: 20.000)

### Maybe (monad)

Trata valores opcionais (`null` / `undefined`) de forma segura, sem exceções ou verificações espalhadas.

- Implementação: `public/app/utils/maybe.js`
- Uso no serviço de notas: `public/app/nota/service.js`

```javascript
Maybe.of(notas)
    .map(notes => notes.flatMap(({ itens }) => itens))
    .map(items => items.filter(item => item.codigo === code))
    .map(items => items.reduce((acc, item) => acc + item.valor, 0))
    .getOrElse(0);
```

### Composição funcional (`pipe` e `compose`)

Encadeia funções pequenas em pipelines legíveis.

- Operadores: `public/app/utils/operators.js`
- Uso: `public/app/nota/service.js`, `public/app/app.js`

### Partial application (`partialize`)

Fixa argumentos parcialmente, produzindo funções especializadas a partir de funções genéricas.

- Implementação: `public/app/utils/operators.js`
- Exemplo: `filterItemsByCode(code)` derivado de `filterItemsByCode`

### Debounce e take-until

Controlam a frequência de execução de ações disparadas pelo usuário.

- `debounceTime` — aguarda um intervalo antes de executar (evita cliques repetidos)
- `takeUntil` — limita quantas vezes uma ação pode ser executada
- Uso combinado via `pipe`: `public/app/app.js`

### Retry, timeout e delay

Tornam chamadas assíncronas mais resilientes.

- Implementação: `public/app/utils/promise-helpers.js`
- `retry(retries, ms, fn)` — tenta novamente após falha
- `timeoutPromise(ms, promise)` — cancela operação que excede o limite
- `delay(ms)` — pausa entre tentativas
- `handleStatus` — trata respostas HTTP

### Event Emitter (Observer)

Desacopla quem emite eventos de quem reage a eles.

- Implementação: `public/app/utils/event-emitter.js`
- Handlers: `public/app/console-handler.js`, `public/app/alert-handler.js`
- Evento `itensTotalizados` emitido após somar itens de notas fiscais

## Estrutura do projeto

```
├── config/
│   └── custom-express.js      # Servidor Express + CORS + static files
├── routes/
│   └── nota.js                # API REST de notas fiscais (mock)
├── public/
│   ├── index.html             # App principal — soma de itens por código
│   ├── decorator.html         # Demo do padrão Decorator
│   ├── memoize.html           # Demo do padrão Memoize
│   ├── trampoline.html        # Demo do padrão Trampoline
│   └── app/
│       ├── app.js             # Composição de operadores + retry + eventos
│       ├── app2.js            # Demo da classe Person decorada
│       ├── models/            # Person + decorators
│       ├── nota/              # Serviço de notas fiscais (Maybe + pipe)
│       └── utils/             # Operadores, Maybe, EventEmitter, helpers
└── server.js
```

## Como executar

```bash
# Instalar dependências
npm install

# Subir o servidor (porta 3000)
node server.js
```

Abra no navegador:

| Página | URL | Descrição |
|--------|-----|-----------|
| App principal | http://localhost:3000 | Botão "Buscar" — soma itens com código `2143` |
| Decorator | http://localhost:3000/decorator.html | Logs de métodos decorados |
| Memoize | http://localhost:3000/memoize.html | Cache de chamadas à API |
| Trampoline | http://localhost:3000/trampoline.html | Recursão sem estourar a pilha |

### API disponível

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/notas` | Lista todas as notas fiscais |
| `GET` | `/notas/:id` | Retorna uma nota por índice |

## Stack

- **Node.js** + **Express** — backend e API mock
- **JavaScript ES Modules** — frontend sem bundler
- **Bootstrap 3** — estilos da interface

## Referências

- [Cangaceiro JavaScript](https://cangaceirojavascript.com.br/) — site oficial
- [Cangaceiro JavaScript — Casa do Código](https://www.casadocodigo.com.br/products/livro-cangaceiro-javascript)
- [O retorno do cangaceiro JavaScript — Casa do Código](https://www.casadocodigo.com.br/products/livro-retorno-cangaceiro-javascript)
- [Repositório oficial do autor](https://github.com/flaviohenriquealmeida)

## Licença

Projeto de estudos pessoal. Consulte a licença do repositório original do autor para referência sobre o material do livro.

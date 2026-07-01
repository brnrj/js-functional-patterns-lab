import { notasService } from './nota/service.js';
import {log, retry } from './utils/promise-helpers.js';
import { takeUntil, debounceTime, partialize, pipe } from './utils/operators.js';
import { timeoutPromise } from './utils/promise-helpers.js';
import { EventEmitter } from './utils/event-emitter.js';

const operations = pipe(
    partialize(takeUntil, 3),
    partialize(debounceTime, 500),
);

const action = operations(() => 
    retry(3, 3000, () => timeoutPromise(200, notasService
        .sumItems('2143')))
        .then(total => EventEmitter.emit('itensTotalizados', total))
        .catch(log)
    );


document.querySelector('#myButton').onclick = action;
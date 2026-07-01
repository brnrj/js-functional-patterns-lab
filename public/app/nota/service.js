import { partialize, pipe } from '../utils/operators.js';
import { handleStatus } from '../utils/promise-helpers.js';
import { Maybe } from '../utils/maybe.js';

const API = 'http://localhost:3000/notas';

const getItemsFromNotes = (notesM) => notesM.map(notes => notes.flatMap(({itens}) => itens));

const filterItemsByCode = (code, itemsM) => itemsM.map(items => items.filter (item => item.codigo === code));

const sumItemsValues = (itemsM) => itemsM.map(items => items.reduce((acc, item) => acc + item.valor, 0));

export const notasService = {
    async listAll() {
        return fetch(API)
        .then(handleStatus)
        .then(notas => Maybe.of(notas))
        .catch((err) => {
            console.log(err);
            return Promise.reject('Não foi possível obter as notas fiscais');
        })
    },
    async sumItems(code) {
        const filterItems = partialize(filterItemsByCode, code);
        const sumItems = pipe(getItemsFromNotes, filterItems, sumItemsValues);
        return this.listAll()
            .then(sumItems)
            .then(result => result.getOrElse(0))
    }
}
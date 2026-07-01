import { decorate } from '../utils/decorate.js';
import { logExecutionTime, inspectMethod } from './decorators.js';
export class Person {
    constructor(name, surname) {
        this.name = name;
        this.surname = surname;
    }

    speak(phrase) {
        const result =  `${this.name} is speaking... ${phrase}`;
        return result;
    }
    
    getFullName() {
        const result = `${this.name} ${this.surname}`;
        return result;
    }
};

decorate(Person, {
    speak: [inspectMethod({ excludeReturn: true }), logExecutionTime],
    getFullName: [logExecutionTime],
});
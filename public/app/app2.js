import { Person } from './models/person.js';

const person = new Person('Bruno', 'Martins')
person.speak('Hello, world!');
person.getFullName();
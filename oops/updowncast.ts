import { Animal } from './polygamy.ts'
import { Dog } from './polygamy.ts'

const animal: Animal = new Dog();

const dog = animal as Dog;

dog.eat();  
dog.bark(); 
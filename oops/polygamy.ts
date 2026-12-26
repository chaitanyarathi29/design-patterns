export class Animal {
    
    eat(): void{
        console.log("Eating");
    }
    sound(): void{
        console.log("Animal sound")
    }
}

export class Dog extends Animal {
    name: string = "";
    
    Dog(name: string){
        this.name = name
    }
    bark() {
        console.log("bark")
    }

    override sound(): void {
        console.log("Bhaw Bhaw!!")
    }
}
const dog1 = new Dog();
const dog2 = new Dog();
const animal: Animal[] = [dog1, dog2];
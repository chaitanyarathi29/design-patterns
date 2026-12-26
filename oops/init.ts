class User {
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;       
    }

    introduce(){
        console.log(`Hi, I'm ${this.name}`);
    }
}

const user1 = new User("Alex", 21);
user1.introduce();

class BankAccount {
    private balance: number = 0;

    private deposit(amount: number){
        if(amount > 0){
            this.balance += amount
        }
    }

    getBalance(){
        return this.balance;
    }
}

const account = new BankAccount();

console.log(account.getBalance());


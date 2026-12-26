abstract class Payment {
    abstract pay(amount: number): void;

    receipt() {
        console.log("Payment completed");
    }
}

class UpiPayment extends Payment implements sound, box{
    pay(amount: number){
        console.log("paid");
    }

    sound(){
        console.log("jai hind")
    }
    boxy(){
        console.log("box ki battery 10% hai")
    }
}

interface sound {
    sound(): void;
}

interface box {
    boxy(): void;
}

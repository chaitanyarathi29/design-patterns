class Engine {
    start() {
        console.log("Engine started");
    }
}

class Car {
    private engine = new Engine();

    startCar() {
        this.engine.start();
    }
}
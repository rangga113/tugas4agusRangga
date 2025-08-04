class Animal {
    constructor(name) {
        this.name = name;
    }
    
    speak() {
        console.log(`${this.name} bersuara`);
    }
}

class Cat extends Animal {
    meow() {
        console.log(`${this.name} mengeong`);
    }
}

class Dog extends Animal {
    bark() {
        console.log(`${this.name} menggonggong`);
    }
}

class Bird extends Animal {
    fly() {
        console.log(`${this.name} sedang terbang`);
    }
}

// Membuat instance kucing
const kucing = new Cat("Tom");
kucing.speak(); // Output: Tom bersuara
kucing.meow();  // Output: Tom mengeong

// Membuat instance anjing
const anjing = new Dog("Hachi");
anjing.speak(); // Output: Hachi bersuara
anjing.bark();  // Output: Hachi menggonggong

// Membuat instance burung
const burung = new Bird("Tweety");
burung.speak(); // Output: Tweety bersuara
burung.fly();   // Output: Tweety sedang terbang

class Animals {
  #name;
  #age;
  #weight;

  constructor(name, age) {
    this.#name = name;
    this.#age = age;
    this.#weight = 5;
  }

  get name() {
    return this.#name;
  }

  get age() {
    return this.#age;
  }

  get weight() {
    return this.#weight;
  }

  play() {
    if (this.#weight > 1) {
      this.#weight -= 1;
      console.log(
        this.#name + " играет и похудел(а). Вес: " + this.#weight + " кг"
      );
    } else {
      console.log(this.#name + " слишком лёгкий(ая), чтобы играть.");
    }
  }

  feed() {
    this.#weight += 1;
    console.log(
      "Вы покормили " +
        this.#name +
        ", и он(а) стал(а) больше на +1 кг. Текущий вес: " +
        this.#weight +
        " кг"
    );
  }

  voice() {
    console.log(this.#name + " издаёт звук.");
  }
}

class Dog extends Animals {
  voice() {
    console.log(this.name + ": woof");
  }
}

class Cat extends Animals {
  voice() {
    console.log(this.name + ": meow");
  }
}

class Parrot extends Animals {
  voice() {
    console.log(this.name + ": car");
  }
}

const dog = new Dog("Шарик", 3);
const cat = new Cat("Лаки", 2);
const parrot = new Parrot("Кеша", 1);

dog.voice();
dog.feed();
dog.play();

cat.voice();
cat.feed();

parrot.voice();
parrot.feed();
parrot.play();

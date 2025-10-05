class Enemys {
    constructor(name) {
        this.name = name;
        this.speed = 2;
        this.attack = 5;
        this.health = 100;
        this.defend = 2;
    }

    attackEnemy() {
        console.log(`enemy attack, attack = ${this.attack}`);
    }

    walk() {
        console.log(`enemy walk, speed = ${this.speed}`);
    }

    dash() {
        console.log(`enemy dash, speed = 5`);
    }

    getInformation() {
        console.log(`${this.name} memiliki speed=${this.speed}, attack=${this.attack}, health=${this.health}, dan defend=${this.defend}`);
    }
}


let musuh = new Enemys("Goblin");

musuh.attackEnemy();      
musuh.walk();             
musuh.dash();             
musuh.getInformation();   

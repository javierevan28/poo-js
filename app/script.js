(()=>{
    "use strict";


    // Clase Animal Dominio
    class Animal{
        // Propiedad privada xD
        #energy;

        // Constructor
        constructor(name, energy = 100){
            this.name = name;
            this.#energy = energy;
        }

        // Getter para la propiedad privada
        get energy(){
            return this.#energy;
        }

        // Setter para la propiedad privada
        set energy(value){
            if(typeof value !== "number"){
                throw new TyepeError ("La energia debe ser un número");
            }
            if(value < 0){
                throw new RangeError ("La energia no puede ser negativa");
            }

            this.#energy = value;
        }

        // Métodos privados

        // gastar energía
        #consumeEnergy(amount){
            if(this.#energy < amount){
                throw new Error(`${this.name} está demasiado cansado`);
            }
            this.#energy -= amount;
        }

        // Ganar energía
        #gainEnergy(amount){
            this.#energy += amount;
        }

        // Métodos públicos
        move(){
            this.#consumeEnergy(10);
            return{
                action: "se movió",
                energy: this.#energy
            };
        }

        run(){
            this.#consumeEnergy(35);
            return{
                action:"corrio",
                energy: this.#energy
            }
        }

        eat(){
            this.#gainEnergy(15);
            return {
                action: "comió",
                energy: this.#energy
            };
        }
    }

    // Clase ui
    class UI{
        constructor(selector) {
            this.container = document.querySelector(selector);
            if(!this.container){
                throw new Error ("Elemento no encontrado");
            }
        }

        showMessage(name, data){
            const p = document.createElement("p");
            p.textContent = `${name} ${data.action} Energia: ${data.energy}`;
            this.container.appendChild(p);
        }

        showError(error){
            const p = document.createElement("p");
            p.textContent = `${error.message}`;
            p.classList.add("error");
            this.container.appendChild(p);
        }
    }

    // instancias 
    const animal= new Animal("Perro");
    const ui = new UI(".js-animal-output");

    try{
        ui.showMessage(animal.name, animal.move())
        ui.showMessage(animal.name, animal.run());
        ui.showMessage(animal.name, animal.eat())
    }catch(error){
        ui.showError(error);
    }

})();
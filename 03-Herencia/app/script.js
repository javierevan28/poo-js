(()=>{
    'use strict';
    
    // Clase empleado
    class Employee{
        constructor(name){
            // Validamos el nombre
            if(!name){
                throw new Error("El nombre del empleado es obligatorio");
            }
            this.name = name;
        }

        getInfo(){
            return `Empleado: ${this.name}`;
        }
    }

    // Clase gerente
    // Debe de llevar extends ya que hereda de empleado
    class Manager extends Employee{
        constructor(name, department){
            // Suoer debe de ir primero
            super(name);

            // Validamos que exista el departamento
            if(!department){
                throw new Error ("El área del gerente es obligatorio");
            }
            this.department = department;
        }

        getInfo(){
            return `Gerente: ${this.name}, Área: ${this.department}`;
        }

    }

    // Clase para la inferfaz
    class UI{
        constructor(selector){

            //Constructor recibe el elemento
            this.container = document.querySelector(selector);

            //Validamos que el elemento exista
            if(!this.container){
                throw new Error ("Elemento no encontrado");
            }
        }

        // Método para mostrar el mensaje recibe el parámetro que va a mostrar
        showMessage (message){
            this.container.innerHTML+=`<p>${message}</p>`;
        }
    }

    // Instancia de la interfaz
    const ui = new UI(".message");

    // instancia de empleado
    const employee1 = new Employee("El jeringas");
    const manager1 = new Manager("Javier","Depto sistemas");

    // Mostrar UI
    ui.showMessage(employee1.getInfo());
    ui.showMessage(manager1.getInfo());
})();
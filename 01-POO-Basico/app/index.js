// Modo estricto
(() =>{
    'use strict';

    // Clase User
    class User{
        // Constructor con 3 propiedades
        constructor(name,password,role){
            this.name = name;
            this.password = password;
            this.role = role;
        }


        // Método para obtener la información del Usuario
        getData (){
            // Devolvemos la 
            return `Hola ${this.name} con contraseña ${this.password} y con rol ${this.role}`;
        }
    }

    // Clase para la interfaz
    class UI{

        // constructor de UI
        constructor(selector){
            this.container = document.querySelector(selector);
            if(!this.container){
                throw new Error ("Elemento no encontrado");
            }
        }


        // Método mostrar mensaje recibe el parámetro que va a mostar
        showMessage(message){
            this.container.innerHTML += `<p>${message}</p>`;
        }
    }
    // Instancia de la interfaz
    const ui = new UI(".message");

    // Variable para llamar a la clase User, además pasamos los parámetros
    const administrator  = new User("Javier","majo","Administrador");
    const usuario1 = new User("Meribe","meribe1","Usuario nivel 1");

    // Muestra el resultado del la variable
    ui.showMessage(administrator.getData());
    ui.showMessage(usuario1.getData());


})();
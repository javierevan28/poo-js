
    function contador (){
        let count = 0; // Variable local dentro de la función contador()

        return function(){
            count++;
            return count;
        };
    }

    //Clase UI
    class UI {
        constructor(selector){
            // Obtenemos el elemento
            this.container = document.querySelector(selector);

            // Validamos el contenedor
            if(!this.container){
                throw new Error ("El elemento no fue encontrado");
            }
        }

        // Método para mostrar la información
        showMessage(message){
            this.container.innerHTML += `<p>${message}</p>`;
        }
    }

    // Instancia de la clase UI
    const ui = new UI(".message");

    // Variable y llamada funcion contador
    const c1 = contador();
    const c2 = contador();


    // Método mostrar menjsae
    ui.showMessage("Valor de C1: "+c1());

    // Segunda llamada de C1
    ui.showMessage("Valor de C1: "+c1());


    ui.showMessage("Valor de C2: "+c2());

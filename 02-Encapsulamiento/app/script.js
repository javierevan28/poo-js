(()=>{

    class Account{

        // propiedad privada
        #balance;
        #initBalance;

        // Constructor
        constructor(initialBalance){
            this.#balance = initialBalance;
            this.#initBalance = initialBalance;
        }

        deposit(amount){
            this.#balance += amount;
        }
        getInitialBalance(){
            return `Tu saldo inicial es de ${this.#initBalance}`;
        }

        getBalance(){
            return `Tu saldo actual con deposios es de ${this.#balance}`;
        }
    }


    // Clase para la interfaz
    class UI{
        constructor(selector){
            this.container = document.querySelector(selector);
            
            // Validamos que el elemento exista
            if(!this.container){
                throw new Error ("Elemento no encontrado");
            }

        }

        // Método para mostrar el mensaje recibe el parámetro que va a mostar
        showMessage(message){
            this.container.innerHTML += `<p>${message}</p>`;
        }
    }


    // Instancia de la interfaz
    const ui =new UI(".message");
    const userAccount = new Account(100);
    userAccount.deposit(40);


    // Mostrar ui
    ui.showMessage(userAccount.getInitialBalance());
    ui.showMessage(userAccount.getBalance());
})();

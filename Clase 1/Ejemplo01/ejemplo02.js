const persona = {
    name:"Franco",
    lastname:"Costabile",
    country: "Argentina",
    age: 25,

    saludar: function() {

        console.log("Mi nombre es: "+ this.nombre); // Cuando yo utilizo el this dentro de un metodo le estoy diciendo que voy hacer referencia a la variable del objeto 
    }
    
}


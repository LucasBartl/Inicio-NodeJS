//Importando do node o modulo fileSystem 
import fs from "node:fs/promises"

const DATABASE_PATH = new URL("db.json", import.meta.url);

export class Database { 

    #database = {};

    //lembrente o constructor é instanciado toda vez que a classe é instanciada 
    constructor(){
        fs.readFile(DATABASE_PATH, "utf8")
        .then((data)=>{
            this.#database = JSON.parse(data);
        })
        .catch(()=>{
            this.#persist();
        });
    }
    
    #persist(){
        fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database));
    }

    //Criando o metodo responsavel pela inserção de dados 
    insert(table, data){

        //Essa condição vai validar se existe a tabela dentro do bd 
        //e se não existir vai criar e adicionar o primeiro dado "data"
        if(Array.isArray(this.#database[table])){
            this.#database[table].push(data);
        }else{
            this.#database[table] = [data];
        }

        this.#persist();
    }

    select(table, filters){

        //?? seria como um else
        //Data verifica se existe dentro do database um select como nome da tabela
        let data = this.#database[table] ?? [];
        
        //Filtra o status 
        if(filters){
            data = data.filter((row) => {
              return Object.entries(filters).some(([key, value])=>{

                return row[key].toLowerCase().includes(value.toLowerCase());
    
                });
            })
        }

        return data;
    }

    
}
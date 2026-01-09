//Essa função de listar os tickets 

export function index({request, response, database}){
    const {status} = request.query;
    
    const filters = status ? {status} : null

    //Essa constante esta acessando o banco e selecionado a tabela tickets 
    const tickets = database.select("tickets", filters);

    return response.end(JSON.stringify(tickets));

}
export async function jsonHandler (request, response) {

    //Array para os buffers 
    const buffers = [];

    //Criando for para pecorrer os chunk que vem da requisição
    for await (const chunk of request){
        buffers.push(chunk);
    }

    try {
        request.body = JSON.parse(Buffer.concat(buffers).toString());  
    } catch (error) {
        request.body = null;   
    }
    //Adicionando o formato do conteudo 
    response.setHeader("Content-Type", "application/json");


}
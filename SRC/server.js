import http from "node:http";

import { jsonHandler } from "./middlewares/jsonHandler.js";
import { routeHandler } from "./middlewares/routeHandler.js";

//funçao que ira receber requisição e resposta 
async function listener(request, response){
    //passando a requisição e resposta para nosso middlewares
    await jsonHandler(request, response); 
   routeHandler(request, response);
}

//Criando o servidor e definindo a porta de conexão 
http.createServer(listener).listen(3333);
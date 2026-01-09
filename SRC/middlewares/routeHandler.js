import { routes } from "../routes/index.js";
//Importando o banco de dados 
import { Database } from "../database/database.js";

import { extractQueryParams } from "../utils/extractQueryParams.js";

const database = new Database();

export function routeHandler(request, response){

    const route = routes.find((route)=> {
        return route.method === request.method && route.path.test(request.url);
    });

    if(route){
         //Estamos vendo se bate com route.path
        const routeParams = request.url.match(route.path);

        const {query} = routeParams.groups;
        request.query = query ? extractQueryParams(query) : {};

        return route.controller({request, response, database});
    };

    //Caso não encontre nada 
    return response.writeHead(404).end("Não encontrado");
}

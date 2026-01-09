import { create } from "../controllers/tickets/create.js"
import { index } from "../controllers/tickets/index.js";
import { update } from "../controllers/tickets/update.js";

export const tickets = [
    {
        method: "POST",
        path: "/tickets",
        //O controller é o responsavel por executar alguma coisa quando a rota for chamada 
        controller: create,
    },
    {
        method: "GET",
        path: "/tickets",
        //O controller é o responsavel por executar alguma coisa quando a rota for chamada 
        controller: index,
    },
    {
        method: "PUT",
        path: "/tickets/:id",
        //O controller é o responsavel por executar alguma coisa quando a rota for chamada 
        controller: update,
    },
];


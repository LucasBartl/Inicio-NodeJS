//importando do node randomUUID que serve para geraçao de ids
import { randomUUID } from "node:crypto"
import { Database } from "../../database/database.js";

export function create({ request, response, database }) {

    //Recuperando dentro do corpo da requisiçao os dados do chamado 
    const { equipament, description, user_name } = request.body

    const ticket = {
        id: randomUUID(),
        equipament,
        description,
        user_name,
        status: "open",
        create_at: new Date(),
        updated_at: new Date()
    };

    database.insert("tickets", ticket)
    return response.writeHead(201).end(JSON.stringify(ticket));
}
// arquivo responsável pela junção de todas as rotas
// aqui as rotas são preparadas antes de serem usadas pelo routeHandler

import { tickets } from "./tickets.js"; 
// importa o array de rotas relacionadas a tickets

import { parseRoutePath } from "../utils/parseRoutePath.js";
// importa a função que transforma o path da rota (string) em Regex

export const routes = [...tickets].map((route) => ({
  // cria um novo array de rotas baseado no array tickets

  ...route,
  // copia todas as propriedades da rota original (method, controller, etc.)

  path: parseRoutePath(route.path)
  // substitui o path original (string) pelo Regex gerado
  // isso permite comparar a URL real com a rota depois
}));

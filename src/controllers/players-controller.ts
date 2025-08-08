import {Request, Response} from "express";
import * as service from "../services/players-service";
import { statisticsModel } from "../models/statistics-model";

// Request e Response: tipos do TypeScript, usados para dar autocompletar e segurança nos parâmetros da função de rota
export const getPlayer = async (request:Request, response:Response) => {
        const HttpResponse = await service.getPlayerService();
        response.status(HttpResponse.statusCode).json(HttpResponse.body);
};

export const getPlayerById = async (request:Request, response:Response) => {
        const id = parseInt(request.params.id);
        const httpResponse = await service.getPlayerByIdService(id);
        response.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postPlayer = async (request:Request, response:Response) => {
        const bodyValue = request.body;
        const httpResponse = await service.createPlayerService(bodyValue);

        if(httpResponse) {
                response.status(httpResponse.statusCode).json(httpResponse.body);
        } 
}

export const deletePlayer = async(request:Request, response:Response) => {
        const id = parseInt(request.params.id);
        const httpResponse = await service.deletePlayerService(id);

        response.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updatePlayer = async(request:Request, response:Response) => {
        const id = parseInt(request.params.id);
        const bodyValue: statisticsModel =  request.body;
        const httpResponse = await service.updatePlayerService(id, bodyValue);
        
        response.status(httpResponse.statusCode).json(httpResponse.body);
};
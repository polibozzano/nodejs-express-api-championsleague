import { PlayerModel } from "../models/players-model";
import { statisticsModel } from "../models/statistics-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as HttpResponse from "../utils/http-helper";

export const getPlayerService = async () => {
    const data = await PlayerRepository.findAllPlayers();
    let response = null;

    if(data) {
        response = await HttpResponse.OK(data);
    } else {
        response = await HttpResponse.NO_CONTENT();
    }
    return response;
};


export const getPlayerByIdService = async (id:number) => {
    //Solicitar ao repository
    const data = await PlayerRepository.findPlayerById(id);
    let response = null;

    if(data) {
        response = await HttpResponse.OK(data);
    } else {
        response = await HttpResponse.NO_CONTENT()
    }
    return response;
};

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    //Verifica se o objeto está vazio
    if (Object.keys(player).length !== 0) {
        await PlayerRepository.insertPlayer(player);
        response = await HttpResponse.CREATED();
    } else {
        response = await HttpResponse.BAD_REQUEST();
    }
    return response;
};

export const deletePlayerService = async (id: number) => {
    let response = null;
    const isDeleted = await PlayerRepository.deleteOnePlayer(id);

    if(isDeleted) {
        response = await HttpResponse.OK({message: "Deleted"});
    } else {
        response = await HttpResponse.BAD_REQUEST();
    }
    return response;
};

export const updatePlayerService = async (id:number, statistics:statisticsModel) => {
    const data = await PlayerRepository.findAndModifyPlayer(id, statistics);
    let response = null;

    if(Object.keys(data).length === 0) {
        response = await HttpResponse.BAD_REQUEST();
    } else {
        response = await HttpResponse.OK(data);
    }
    return response;
};
////Criando um servidor Web simples com Express
import express from "express";
import router from "./routes/routes";
import cors from "cors";

function createApp() {
    const app = express();

    //Aqui é dito ao Express: Use esse middleware (json) para aceitar dados em JSON no corpo das requisições (req.body)
    app.use(express.json())
    //Criando uma rota GET no caminho "/". Quando alguém acessar a porta, o arquivo de rotas será executado.
    app.use("/api", router);
    //Cors opcional
    app.use(cors());

    return app;
};

export default createApp;

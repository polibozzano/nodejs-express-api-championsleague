import createApp from "./app";

const app = createApp();
const port = process.env.PORT;

//Aqui é onde se liga ao servidor. O Express começa a escutar requisições naquela porta.
app.listen(port, () => {
    console.log(`⚡ Server running at port http://localhost:${port}`)
});



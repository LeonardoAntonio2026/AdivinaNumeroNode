import app from "./app.js";
import "dotenv/config";

app.listen(process.env.PORT || 3000, ()=>{
    console.log("Servidor corriendo en el puerto 3000")
})

import app from "./src/app.js";
import connectTodb from "./src/config/db.js";

connectTodb()

app.listen(process.env.PORT || 8000, () => {
    console.log("Server started")
})
import app from "./app";
import config from "./config";


const main = () => {

    app.listen(config.port, () => {
        console.log(`server is running at port ${config.port}`)
    })
}
main()
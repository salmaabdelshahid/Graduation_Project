import dotenv from "dotenv"
import path from "path"
const envFilePath = path.resolve(process.cwd(), `.env.${process.env.NODE_ENV}`)
dotenv.config({
    path : envFilePath
})

const myConfig ={
    port : Number(process.env.PORT),
    urlDB : process.env.DB_URL
}
export default myConfig
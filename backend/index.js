import express, { response } from 'express';
import cors from 'cors';
import {PORT, mongodbURL} from "./config.js";
import mongoose from 'mongoose';
import {Book} from './models/bookModel.js';
import booksRoute from './routes/booksRoute.js';


const app = express();

app.use(express.json());

app.get('/',(req,res)=>{
    console.log(req);
    return res.status(234).send('Welcome to mern stack tutorial');
});
app.use(cors({
    origin:'*',
    methode:['GET','POST','PUT','DELETE'],
    allowedHeaders:['Content-Type'],
}
));
app.use('/books',booksRoute);

mongoose 
.connect(mongodbURL)
.then(()=>{
console.log(`App connected to database`);
app.listen(PORT,()=>{
    console.log(`App is listening to port: ${PORT}`);
});
})
.catch((error)=>{
    console.log(error);
});


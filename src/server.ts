import express from "express";
import sequelize from "./config/database";
import hotelRoutes from './routes/hotelRoutes'
import './models';

const app=express();
const PORT=3000;

app.use(express.json());
app.use('/hotels', hotelRoutes);


const startServer = async()=>{
    try{
        await sequelize.authenticate();
        console.log('Conexiunea la baza de date a fost realizata cu succes');
    
        await sequelize.sync({alter:true});
        console.log('Tabelele au fost sincronizate');
        
        app.listen(PORT, ()=>{
            console.log(`Serverul ruleaza pe http://localhost:${PORT}`);
        });
    }catch(error){
        console.error('Eroare la conectarea cu baza de date: ',error);
    }
};

startServer();
import { Request, Response } from "express";
import {Hotel, Airport, PriceOffer} from '../models';
import { request } from "node:http";
import { Where } from "sequelize/lib/utils";
import Review from "../models/Review";

export const getAllHotels= async (req:Request, res: Response)=>{
    try{
        const hotels=await Hotel.findAll();
        res.status(200).json(hotels);
    }
    catch(error){
        res.status(500).json({message: 'Eroare la preluarea Hotelurilor', error});
    }
};

export const getHotelByName= async (req:Request, res: Response)=>{
    try{
        const paramName=req.params.name;
        const hotel=await Hotel.findOne({
            where: {GlobalPropertyName: paramName}
        });
        if(!hotel){
            return res.status(404).json({message: 'Hotelul nu figureaza in baza de date'});
        }
                return res.status(200).json(hotel);
    }
    catch(error){
        res.status(500).json({message:'Eroare la cautarea hotelului', error});
    }
};

export const createHotel=async (req:Request, res: Response)=>{
    try{
        const newData=req.body;
        const newHotel= await Hotel.create(newData)
        res.status(201).json(newHotel);
    }
    catch(error){
        res.status(500).json({message: 'Eroare la crearea hotelului'});
    }
};

export const updateHotel=async (req: Request, res: Response)=>{
    try {
      
        const hotelId= req.params.id;
        const dateNoi= req.body;
          
        const updated=await Hotel.update(dateNoi,  {where: {GlobalPropertyID: hotelId}});
        res.status(200).json({message:'Hotel actualizat!'});
        
    }
    catch(error){
        res.status(500).json({message:'Eroar la actualizarea hotelului', error});
    }
};

export const deleteHotel=async(req: Request, res: Response)=>{
    try{
        const hotelId=req.params.id;

        const deleted=await Hotel.destroy({where:{GlobalPropertyID:hotelId}});
        res.status(200).json({message:'Hotelul a fost sters!'});
    }
    catch(error){
        res.status(500).json({message:'Eroare la stergerea hotelului', error});
    }
};

const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Raza Pământului în kilometri
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    return R * c; // Rezultatul în km
};

export const bestOffer = async(req:Request, res: Response)=>{
    try{
        const {iataCode}=req.params;
        console.log(`Cautam oferte pentru aeroportul: ${iataCode}`);
        
        const aip=await Airport.findOne({
            where: {IataCode: iataCode}
        });

        if(!aip){
            return res.status(404).json({message: 'Aeroportul nu a fost gasit in BD'});
        }

        const aipLat= parseFloat((aip as any).AirportLatitude);
        const aipLon = parseFloat((aip as any).AirportLongitude);

        const hotels= await Hotel.findAll({
        include:[{model: PriceOffer, required: true}]
        });
        console.log(`Am gasit ${hotels.length} hoteluri cu oferte de pret`);

        const results= hotels.map(hotel=>{
            const hotelData=(hotel as any).get({plain: true});

            const hLat= parseFloat(hotelData.PropertyLatitude);
            const hLon= parseFloat(hotelData.PropertyLongitude);

            let dist=0;
            console.log(`Hotel: ${hotelData.GlobalPropertyName} | Parsed Lat: ${hLat} | Parsed Lon: ${hLon}`);

            if(!isNaN(hLat) && !isNaN(hLon) && !isNaN(aipLat) && !isNaN(aipLon) ){
                dist=calculateDistance(aipLat, aipLon, hLat, hLon);
            }
            else{
                console.log(`Date GPS invalide pentru hotelul: ${(hotel as any).GlobalPropertyName}`);
            }

            return{
                Name:(hotel as any).GlobalPropertyName,
                Distance_KM: parseFloat(dist.toFixed(2)),
                Offer: (hotel as any).PriceOffer?.Price1
            };
        });
        
        results.sort((a,b)=>a.Distance_KM - b.Distance_KM);

        res.status(200).json({message:`Aeroport gasit: ${(aip as any).AirportName}`,
                            coords: {lat: aipLat, lon:aipLon},
                            TopOffers: results.slice(0,3)
            });
    } catch(error){
        res.status(500).json({message: 'Eroare la calcularea ofertelor ', error});
    }
}

export const getReviewsByName=async(req: Request, res: Response)=>{
    try{
        const paramName=req.params.name;
        const hotel=await Hotel.findOne({
            where: {GlobalPropertyName: paramName}
        });
        if(!hotel){
            return res.status(404).json({message: 'Hotelul nu figureaza in baza de date'});
        }

        const hID=(hotel as any).GlobalPropertyID;
        const revs= await Review.findAll({
            where:{GlobalPropertyID: hID}
        })
                return res.status(200).json({message: 'Recenzii: \n', revs});
    }
    catch(error){
        res.status(500).json({message:'Eroare la cautarea hotelului', error});
    }
}
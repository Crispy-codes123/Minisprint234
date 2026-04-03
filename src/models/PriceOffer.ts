import { DataTypes, Model  } from "sequelize";  
import sequelize from "../config/database";

class PriceOffer extends Model{}

PriceOffer.init(
    {   
        OfferID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        Price1: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        Price2: {
            type: DataTypes.DECIMAL(10,2),
        },
        Price3: {
            type: DataTypes.DECIMAL(10,2),
        },
        Price4: {
            type: DataTypes.DECIMAL(10,2),
        },
        Price5: {
            type: DataTypes.DECIMAL(10,2),
        },
        GlobalPropertyID: {
        type: DataTypes.INTEGER,
        allowNull: false,
        },
    },
    {
        sequelize,
        modelName: 'PriceOffer',
        tableName: 'PriceOffers',
        timestamps: false,
    }
);

export default PriceOffer;
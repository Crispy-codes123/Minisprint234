import { DataTypes, Model  } from "sequelize";  
import sequelize from "../config/database";

class City extends Model{}

City.init(
    {
        CityID:{
            type: DataTypes.INTEGER,
            primaryKey: true,
        },
        CityName: {
            type:DataTypes.STRING(100),
        },
        Country: {
            type: DataTypes.STRING(50),
        },
    },
    {
        sequelize,
        modelName: 'City',
        tableName: 'Cities',
        timestamps: false,
    }
);

export default City;
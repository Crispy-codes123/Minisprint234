import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class Region extends Model{}

Region.init(
    {
        PropertyStateProvinceID:{
            type:DataTypes.INTEGER,
            primaryKey: true,
        },
        PropertyStateProvinceName:{
            type: DataTypes.STRING(100),
        },
    },
    {
        sequelize,
        modelName: 'Region',
        tableName:'Regions',
        timestamps: false,
    }
);

export default Region;
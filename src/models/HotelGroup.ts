import { DataTypes, Model, STRING } from 'sequelize';
import sequelize from '../config/database'; // Aducem conexiunea creată la pasul anterior

class HotelGroup extends Model {}

HotelGroup.init(
  {
    HotelGroupID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    HotelgroupName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    },  
  {
    sequelize, // Instanța de conexiune
    modelName: 'HotelGroup',
    tableName: 'HotelGroups',
    timestamps: false, // Oprim generarea automată a coloanelor 'createdAt' și 'updatedAt', deoarece nu sunt în schema ta
  }
       
);

export default HotelGroup;
import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database'; // Aducem conexiunea creată la pasul anterior

class Airport extends Model {}

Airport.init(
  {
    AirportID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement:true,
    },
    IataCode: {
      type: DataTypes.STRING(50),
    },
    AirportName: {
      type: DataTypes.STRING(100),
    },
    CityID: {
      type: DataTypes.INTEGER,
    },
    AirportLatitude: {
      type: DataTypes.DECIMAL(9, 6),
    },
    AirportLongitude: {
      type: DataTypes.DECIMAL(9, 6),
    },
  },
  {
    sequelize, // Instanța de conexiune
    modelName: 'Airport',
    tableName: 'Airports',
    timestamps: false, // Oprim generarea automată a coloanelor 'createdAt' și 'updatedAt', deoarece nu sunt în schema ta
  }
);

export default Airport;
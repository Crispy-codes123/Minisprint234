import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database'; // Aducem conexiunea creată la pasul anterior

class Hotel extends Model {}

Hotel.init(
  {
    GlobalPropertyID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      // Dacă vrei ca baza de date să genereze automat ID-urile noi la POST, decomentează linia de mai jos:
      // autoIncrement: true, 
    },
    SourcePropertyID: {
      type: DataTypes.STRING(50),
    },
    GlobalPropertyName: {
      type: DataTypes.STRING(100),
    },
    GlobalChainCode: {
      type: DataTypes.STRING(10),
    },
    PropertyAddress1: {
      type: DataTypes.TEXT,
    },
    PropertyAddress2: {
      type: DataTypes.TEXT,
    },
    PrimaryAirportCode: {
      type: DataTypes.STRING(10),
    },
    CityID: {
      type: DataTypes.INTEGER,
    },
    PropertyStateProvinceID: {
      type: DataTypes.INTEGER,
    },
    PropertyZipPostal: {
      type: DataTypes.STRING(20),
    },
    PropertyPhoneNumber: {
      type: DataTypes.STRING(20),
    },
    PropertyFaxNumber: {
      type: DataTypes.STRING(20),
    },
    SabrePropertyRating: {
      type: DataTypes.DECIMAL(3, 1),
    },
    PropertyLatitude: {
      type: DataTypes.DECIMAL(9, 6),
    },
    PropertyLongitude: {
      type: DataTypes.DECIMAL(9, 6),
    },
    HotelGroupID:{
      type:DataTypes.INTEGER,
      allowNull: true,
    },
    SourceGroupCode: {
      type: DataTypes.STRING(10),
    },
  },
  {
    sequelize, // Instanța de conexiune
    modelName: 'Hotel',
    tableName: 'Hotels',
    timestamps: false, // Oprim generarea automată a coloanelor 'createdAt' și 'updatedAt', deoarece nu sunt în schema ta
  }
);

export default Hotel;
import City from "./City";
import Region from "./Region";
import Hotel from "./Hotel";
import PriceOffer from './PriceOffer';
import Airport from './Airport';
import HotelGroup from "./HotelGroup";
import Review from "./Review";

City.hasMany(Hotel,{foreignKey:'CityID'});
Hotel.belongsTo(City,{foreignKey:'CityID'});

Region.hasMany(Hotel,{foreignKey: 'PropertyStateProvinceID'});
Hotel.belongsTo(Region,{foreignKey:'PropertyStateProvinceID'});

HotelGroup.hasMany(Hotel,{foreignKey: 'HotelGroupID'} );
Hotel.belongsTo(HotelGroup,{foreignKey: 'HotelGroupID'});

Hotel.hasOne(PriceOffer, {foreignKey: 'GlobalPropertyID'});
PriceOffer.belongsTo(Hotel, {foreignKey: 'GlobalPropertyID'});

Hotel.hasMany(Review, { foreignKey: 'GlobalPropertyID' });
Review.belongsTo(Hotel, { foreignKey: 'GlobalPropertyID' });

export {City, Region, Hotel, PriceOffer, Airport, HotelGroup};
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('hotels_db', 'postgres','5UYPkequ27Mj',{
    host:'localhost',
    dialect:'postgres',
});

export default sequelize;
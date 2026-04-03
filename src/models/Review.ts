import { DataTypes, Model  } from "sequelize";  
import sequelize from "../config/database";

class Review extends Model{}

Review.init(
    {   
        ReviewID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        Review: {
            type: DataTypes.STRING(5000),
            allowNull: false,
        },
        Author:{
            type: DataTypes.STRING(50),
            allowNull:false,
        },
        GlobalPropertyID: {
        type: DataTypes.INTEGER,
        allowNull: false,
        },
    },
    {
        sequelize,
        modelName: 'Review',
        tableName: 'Reviews',
        timestamps: false,
    }
);

export default Review;
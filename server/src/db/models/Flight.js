import {DataTypes} from "sequelize";
import db from "./configs/ModelConfig.js"

const Flight = db.define("Flight", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    code: { type: DataTypes.STRING, allowNull: false, unique: true },
    origin: { type: DataTypes.STRING, allowNull: false },
    destination: { type: DataTypes.STRING, allowNull: false },
    departure_time: { type: DataTypes.STRING, allowNull: false },
    arrival_time: { type: DataTypes.STRING, allowNull: false },
    max_per_user: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 3 },
    is_active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
}, {
    tableName: "flights",
    timestamps: false,
});

export default Flight;
import {DataTypes} from "sequelize";
import db from "./configs/ModelConfig.js"

const Seat = db.define("Seat", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    flight_id: { type: DataTypes.INTEGER, allowNull: false },
    seat_no: { type: DataTypes.STRING, allowNull: false },
    is_blocked: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
}, { tableName: "seats", timestamps: false });

export default Seat;
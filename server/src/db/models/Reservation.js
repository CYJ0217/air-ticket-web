import {DataTypes} from "sequelize";
import db from "./configs/ModelConfig.js"
const Reservation = db.define("Reservation", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    flight_id: { type: DataTypes.INTEGER, allowNull: false },
    seat_no:{type: DataTypes.STRING, allowNull:false},
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: "CONFIRMED" },
}, {
    tableName: "reservations",
    timestamps: false,
});

export default Reservation;
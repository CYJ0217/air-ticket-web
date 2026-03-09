import User from "../User.js";
import Flight from "../Flight.js";
import Reservation from "../Reservation.js";
import Seat from "../Seat.js";

function initAssociation() {
    User.hasMany(Reservation, {foreignKey: "user_id"});
    Reservation.belongsTo(User, {foreignKey: "user_id"});

    Flight.hasMany(Reservation, {foreignKey: "flight_id"});
    Reservation.belongsTo(Flight, {foreignKey: "flight_id"});

    Flight.hasMany(Seat, {foreignKey: "flight_id"});
    Seat.belongsTo(Flight, {foreignKey: "flight_id"});

    return{
        User,
        Flight,
        Seat,
        Reservation,
    };
}
export default initAssociation;
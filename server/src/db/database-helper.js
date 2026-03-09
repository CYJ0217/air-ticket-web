import modelAssociation from "./models/configs/ModelAssociation.js";

const models = modelAssociation();

export const {
    User,
    Flight,
    Seat,
    Reservation,
} = models;
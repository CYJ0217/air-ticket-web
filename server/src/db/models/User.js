import {DataTypes} from "sequelize";
import db from "./configs/ModelConfig.js"

const User = db.define("User", {
    email: {type: DataTypes.STRING, allowNull: false, unique: true, validate: {
            isEmail: true}},
    password: {type: DataTypes.STRING, allowNull: false},
    admin: {type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false},
    is_active: {type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true},
},{tableName:"users",timestamps:false});

export default User;
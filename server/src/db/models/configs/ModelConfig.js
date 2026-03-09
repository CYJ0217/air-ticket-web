import { Sequelize } from 'sequelize';

const db = new Sequelize({
    dialect: 'sqlite',
    storage: `db/database.${process.env.NODE_ENV}.sqlite`,
    logging: false,
    define: {
        timestamps: false,
    }
});

export default db;
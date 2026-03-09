import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger-config.js';
import authRoutes from "./routes/authRoutes.js";
import flightsRoutes from "./routes/flightRoutes.js";
import reservationRoutes from "./routes/reservationRoutes.js";

const nodeEnv = process.env.NODE_ENV || 'dev';
const app = express();
const port = process.env.PORT || '3000';

// Global middleware
app.use(express.json());
app.use(cors());


// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/auth',authRoutes);
app.use('/api/flights',flightsRoutes);
app.use('/api/reservations',reservationRoutes);

// Global error handler
app.use(function (err, req, res, next) {
    res
        .status(err.status || 500)
        .json({
            message: err.message || 'Something went wrong!'
        });
});

// Setup server, by default on port 3000
app.listen(port, () => {
    // We allow this one console log here, because it helps us understand the server is actually running.
    // eslint-disable-next-line no-console
    console.log(`App listening on port ${port}, running in ${nodeEnv} mode.`);

});

export default app;
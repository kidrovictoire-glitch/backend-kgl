require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const connectDB = require('./config/dv');

// Connect to MongoDB
connectDB();


const app = express();
app.use(express.json());


// Swagger Configuration
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: { title: 'Karibu Groceries API', version: '1.0.0' },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        }
    },
    apis: ['./routes/*.js'],
};
const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Mount Routers
app.use('/users', require('./routes/userRoutes'));
app.use('/procurement', require('./routes/procurementRoutes'));
app.use('/sales', require('./routes/salesRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
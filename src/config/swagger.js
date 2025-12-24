const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Room Management API',
            version: '1.0.0',
            description: 'API documentation for Room Management System',
            contact: {
                name: 'API Support',
                email: 'Q7OoK@example.com',
            }
        },
        servers: [
            {
                url: 'http://localhost:4000',
            }
        ],
        components: {
            schemas: {
                Room: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        capacity: { type: 'integer' },
                        description: { type: 'string' }
                    }
                }
            }
        },
    },

    apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
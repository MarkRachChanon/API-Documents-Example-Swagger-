const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Room Management API',
        version: '1.0.0',
        description: 'API documentation for Room Management System',
    },
    host: 'localhost:4000',
    schema: ['http'],
    tags: [
        { name: 'Rooms', description: 'Endpoints related to room management' }
    ],
    definitions: {
        Room: {
            id: 'string',
            name: 'string',
            capacity: 0,
            description: 'string'
        }
    }
};

swaggerAutogen('./swagger-output.json', ['./src/routes/*.js'], doc);
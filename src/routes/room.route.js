const express = require('express');
const app = express.Router();
const controller = require('../controllers/room.controller');

app.get('/', controller.getRooms);
    // #swagger.tags = ['Rooms']
    // #swagger.summary = 'ดึงข้อมูลห้องทั้งหมด'
    // #swagger.description = 'Get all rooms in the system'

app.get('/:id', controller.getRoomById);
    // #swagger.tags = ['Rooms']
    // #swagger.summary = 'ดึงข้อมูลห้องตาม ID'
    // #swagger.description = 'Get a specific room by ID'
    // #swagger.parameters['id'] = { description: 'Room ID' }

app.post('/', controller.createRoom);
    // #swagger.tags = ['Rooms']
    // #swagger.summary = 'สร้างห้องใหม่'
    // #swagger.description = 'Create a new room'
    /* #swagger.requestBody = {
        required: true,
        content: {
            "application/json": {
                schema: { $ref: "#/definitions/Room" }
            }
        }
    } */

app.put('/:id', controller.updateRoom);
    // #swagger.tags = ['Rooms']
    // #swagger.summary = 'แก้ไขข้อมูลห้อง'
    // #swagger.description = 'Update an existing room'
    // #swagger.parameters['id'] = { description: 'Room ID' }
    /* #swagger.requestBody = {
        required: true,
        content: {
            "application/json": {
                schema: { $ref: "#/definitions/Room" }
            }
        }
    } */

app.delete('/:id', controller.deleteRoom);
    // #swagger.tags = ['Rooms']
    // #swagger.summary = 'ลบห้อง'
    // #swagger.description = 'Delete a room from the system'
    // #swagger.parameters['id'] = { description: 'Room ID' }

module.exports = app;
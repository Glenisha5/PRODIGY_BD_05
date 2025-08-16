const Room = require('../models/Room'); 
const Booking = require('../models/Booking');
const bcrypt = require("bcrypt");  

exports.createRoom = async (req, res) => {
    const { name, description, price, available_from, available_until } = req.body;

    try {
        const room = new Room({
            name,
            description,
            price,
            available_from,
            available_until,
        });

        await room.save();
        res.status(201).json(room);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};


exports.getRooms = async (req, res) => {
    try {
        const rooms = await Room.find();
        res.json(rooms);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};


exports.getRoomById = async (req, res) => {
    const { roomId } = req.params;

    try {
        const room = await Room.findById(roomId);
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }
        res.json(room);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};


exports.updateRoom = async (req, res) => {
    const { roomId } = req.params;
    const { name, description, price, available_from, available_until } = req.body;

    try {
        const room = await Room.findByIdAndUpdate(roomId, {
            name,
            description,
            price,
            available_from,
            available_until,
        }, { new: true });

        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        res.json(room);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};


exports.deleteRoom = async (req, res) => {
    const { roomId } = req.params;

    try {
        const room = await Room.findByIdAndDelete(roomId);
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        res.json({ message: 'Room deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
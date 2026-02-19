const mongoose = require('mongoose');

const timetableSchema =new mongoose.Schema({
    from: String,
    to: String,
    dept: String,
    section: String,
    batch: Number,
    sem_number: Number,
    start_from: {
        date: Date,
        month: String,
    },
    day_by_day: [{
        day: {
            type: String,
            enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
        },
        times: [{
            from_time: String,
            to_time: String,
            class_type: {
                type: String,
                enum: ['theory' , 'lab' , 'lunch' , 'break' , 'sports' , 'mentor' , 'placements' , 'others']
            },
            room_no: Number,
            block: String,
        }]
    }],
},{timestamps: true});


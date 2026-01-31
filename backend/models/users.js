
const mongoose = require('mongoose');
const Counter = require('./counter');

const userschema = new mongoose.Schema({
    userid: {type: Number, unique: true},
    name:   {type: String, required: true},
    email:  {type: String, required: true, unique: true},
    mobile: {type: String, required: true},
    password:{type: String, required: true}
});

userschema.pre('save', async function () {
    if(this.isNew){
        const counter = await Counter.findByIdAndUpdate(
           { _id: 'userid'},
           { $inc: {seq: 1}},
           { new : true, upsert: true}
        );
        this.userid = counter.seq;
    }
});

module.exports = mongoose.model('User', userschema);

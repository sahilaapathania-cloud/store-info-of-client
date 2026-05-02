const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose');

// Add DB connection here
mongoose.connect("mongodb://127.0.0.1:27017/advance2");

const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('User', userSchema);

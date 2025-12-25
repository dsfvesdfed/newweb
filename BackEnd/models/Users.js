const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const passwordHash = require("../middlewares/passwordHash");
const { Schema } = mongoose;

const userSchema = new Schema({
  username: { type: String, required: true },
/*   role: { type: String, default: "User" },
  email: { type: String, required: true, unique: true },
  telephone: { type: String, unique: true }, */
  password: { type: String, required: true },
/*   status: { type: String, default: "Passive" },
  competences: { type: Object, default: {} }, */
});

userSchema.pre("save", passwordHash);

userSchema.methods.comparePassword = function(password) { 
return bcrypt.compare(password, this.password); 
};

const User = mongoose.model('User', userSchema);
module.exports = User;

const User = require('../models/user-model.js');
const mongoose = require('mongoose');

const createUser = async (name, age) => {
    return await User.create(
        { name: name, age: age }
    );
}

const getUsers = async (name, age) => {
    return await User.find();
}

const updateUser = async (id, name, age) => {
    const updatedUser =  await User.findByIdAndUpdate(
        id,
        { name: name, age: age },
        { new: true}
    );
    return updatedUser;
}

const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id)
}

const disconnect = async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
        await mongoose.connection.close();
    }
}

module.exports = { 
    createUser,
    getUsers,
    updateUser,
    deleteUser,
    disconnect 
};
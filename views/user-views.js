const userController = require('../controllers/user-controller.js');
const mongoose = require('mongoose');
const prompt = require('prompt-sync')();

const _printUser = (id, name, age) => {
    console.log(`    id: ${id} --  Name: ${name}, Age: ${age}`);
};

const _getUserId = (operation) => {
    return prompt(`    Copy and paste the id of the customer you would like to ${operation} here: `);
};

const _newUserName = () => {
    return prompt(`    What is the customers new name? `);
};

const _newUserAge = () => {
    return prompt(`    What is the customers new age? `);
};

const _getUsersList = async () => {
    const userList = await userController.getUsers();
    for (const user of userList) {
        _printUser(user.id, user.name, user.age);
    }
};

const createUser = async () => {
    console.log();
    const name = _newUserName();
    console.log();
    const age = parseInt(_newUserAge());
    console.log();
    const newUser = await userController.createUser(name, age);
    _printUser(newUser.id, newUser.name, newUser.age);
};
const getUsers = async () => {
    console.log(`\n    Below is a list of customers:\n`);
    await _getUsersList();
};
const updateUser = async () => {
    console.log(`\n    Below is a list of customers:\n`);
    await _getUsersList();
    console.log();
    const id = _getUserId(`update`);
    console.log();
    const editName = _newUserName();
    console.log();
    const editAge = parseInt(_newUserAge());
    console.log();
    const updatedUser = await userController.updateUser(id, editName, editAge);
    _printUser(updatedUser.id, updatedUser.name, updatedUser.age);
};
const deleteUser = async () => {
    console.log(`\n    Below is a list of customers:\n`);
    await _getUsersList();
    console.log();
    const deletedUser = await userController.deleteUser(_getUserId(`delete`));
    console.log()
    _printUser(deletedUser.id, deletedUser.name, deletedUser.age);
    console.log();
};

const disconnect = async () => {
    await userController.disconnect();
    console.log(`\n    exiting...\n`);
}
module.exports = { 
    createUser,
    getUsers,
    updateUser,
    deleteUser,
    disconnect
};
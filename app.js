const dotenv = require('dotenv');
dotenv.config({ quiet: true });
const mongoose = require('mongoose');
const prompt = require('prompt-sync')();
const userView = require('./views/user-views.js');

const welcomeMessage = `
    Welcome to the CRM`;
const actionMessage = `
    What would you like to do?

        1. Create a customer
        2. View all customers
        3. Update a customer
        4. Delete a customer
        5. Quit
`;
const actionText = `    Number of action to run: `;

console.log(welcomeMessage);

const main = (async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    let runApp = true;
    while (runApp) {
        console.log(actionMessage);
        const actionToRun = prompt(actionText);
        switch (actionToRun) {
            case '1':
                await userView.createUser()
                break;
            case '2':
                await userView.getUsers()
                break;
            case '3':
                await userView.updateUser()
                break;
            case '4':
                await  userView.deleteUser()
                break;
            case '5':
                await userView.disconnect()
                runApp = false;
                break;
            default:
                console.log(`    Please choose a valid option.`);
        }
    }
})();
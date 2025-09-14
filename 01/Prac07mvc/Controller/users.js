const data = require('../data.json');
const users = data.users;

const createUser = (req, res) => {
    const allUsers = users.push(req.body)
    res.json(allUsers);
};

const getAllUsers = (_req, res) => {
    res.json(users)
};

const getUser = (req, res) => {
    const userId = +req.params.id;
    res.json(users.find(e => e.id === +userId))
};

const replaceUser = (req, res) => {
    const userId = +req.params.id;
    const userIndex = users.findIndex(e => e.id === +userId);
    users.splice(prodIndex, 1, { id: userId, ...req.body });
    res.status(202).send(`Update Sucessfully ${userIndex}`)
};

const updateUser = (req, res) => {
    const userId = +req.params.id;
    const userIndex = users.findIndex(e => e.id === +userId);
    const user = users[userIndex];
    users.splice(userIndex, 1, { ...user, ...req.body });
    res.status(202).send(`Update Sucessfully ${userIndex}`)
};

const deleteUser = (req, res) => {
    const userId = +req.params.id;
    const userIndex = users.findIndex(e => e.id === +userId);
    const user = users[userIndex];
    users.splice(userIndex, 1);
    res.status(202).send(`Product Deleted ${userIndex}`)
};

module.exports = { createUser, getAllUsers, getUser, replaceUser, updateUser, deleteUser };
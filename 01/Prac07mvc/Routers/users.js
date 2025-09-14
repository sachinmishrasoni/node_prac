const express = require('express');
const { createUser, getAllUsers, getUser, replaceUser, updateUser, deleteUser } = require('../Controller/users');

const router = express.Router();

router
    .post('/', createUser)
    .get('/', getAllUsers)
    .get('/:id', getUser)
    .put('/:id', replaceUser)
    .patch('/:id', updateUser)
    .delete('/:id', deleteUser);

exports.router = router;
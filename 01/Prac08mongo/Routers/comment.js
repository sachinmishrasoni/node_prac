const express = require('express');
const { getComment, getAllComments, createComment } = require('../Controller/comment');

const router = express.Router();

router
    .post('/', createComment)
    .get('/', getAllComments)
    .get('/:id', getComment);

exports.router = router;
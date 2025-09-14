const dbConnection = require("../mongodb");

const createComment = async (req, res) => {
    let data = await dbConnection();
    data.insertOne({...req.body});
    res.status(200).send('Comment added.')
}
const getAllComments = async (req, res) => {
    // dbConnection().then((res) => {
    //     res.find().toArray().then((data) => console.log(data))
    // });

    let data = await dbConnection();
    data = await data.find().toArray();
    res.json(data)
};

const getComment = async (req, res) => {
    const commId = +req.params.id;

    let data = await dbConnection();
    data = await data.findOne({_id: commId});
    res.json(data)
}


module.exports = { createComment, getAllComments, getComment };
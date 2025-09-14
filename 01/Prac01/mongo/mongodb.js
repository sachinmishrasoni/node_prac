// ********** NodeJs Connect with MongoDB ********** //

const { MongoClient } = require('mongodb');
const url = 'mongodb://0.0.0.0:27017';
const dataBase = 'shop';
const client = new MongoClient(url);

async function dbConnection() {
    let result = await client.connect();
    let db = result.db(dataBase);
    return db.collection('comments');
    // let response = await coll.find({}).toArray();
    // console.log(response);
}

module.exports = dbConnection;
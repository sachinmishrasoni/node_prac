const { MongoClient } = require('mongodb');

const url = 'mongodb://0.0.0.0:27017';
const client = new MongoClient(url);

const dbName = 'shop';

const dbConnection = async () => {
    await client.connect();
    const db = client.db(dbName);
    return db.collection('comments')
}

module.exports = dbConnection;
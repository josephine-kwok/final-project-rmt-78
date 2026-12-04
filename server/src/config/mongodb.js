import { MongoClient } from 'mongodb';

// define uri, database name and client
const uri = process.env.MONGODB_URI
const db_name = process.env.MONGODB_DB_NAME
const client = new MongoClient(uri)
let db = null

function connect(){
    db = client.db(db_name)
    return db
}

function getDB(){
    if(!db) return connect()
    return db
}

export { connect, getDB}
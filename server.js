const {createServer} = require('node:http');
const dotenv = require('dotenv');
const hostname = '127.0.0.1';
const express = require('express');
const MongoClient = require('mongodb').MongoClient;
const bodyParser = require('body-parser');
const cors = require('cors')

dotenv.config();

// Connection URL
const url ='mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
const app = express();
const port = 3000;
app.use(bodyParser.json());
app.use(cors( {origin: 'http://localhost:5173'} ))

client.connect();

//get the password
app.get('/',async(req,res)=>{
const db = client.db(dbName);
const collection = db.collection('passwords');
const findResult = await collection.find({}).toArray();
  res.json(findResult);
})

//save the pssword
app.post('/',async(req,res)=>{
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(password);
  res.send({success:true, result:findResult});
})

//delete the password
app.delete('/',async(req,res)=>{
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.deleteOne(password);
  res.send({success:true, result:findResult});
})


// Start the server
app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});


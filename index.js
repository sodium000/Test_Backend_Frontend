const express = require("express");
require('dotenv').config();
const { MongoClient, ServerApiVersion } = require('mongodb');
const Cors = require("cors");
const app = express();
const port = 3000;

app.use(Cors());
app.use(express.json())

app.get("/", (req, res) => {
  res.send("hello this is my fast ");
});

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@chat-application.qhq6ecs.mongodb.net/?appName=chat-application`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

  async function run() {
    try {
        await client.connect();
        //Database connection
        const userDb = client.db("userDb")
        const userCollection = userDb.collection('users')

        // getData from mongodb
        app.get("/users",async (req,res)=>{
          const cursor = userCollection.find();
          const alldata = await cursor.toArray();
          res.send(alldata)
        })

        
        // add databse
        app.post('/users',async (req,res)=>{
          const NewUser = req.body
          const result = await userCollection.insertOne(NewUser);
          console.log(result)
          res.send(result);
        
        })

        await client.db("admin").command({ ping:1 });
        console.log('pinged your deployment.You successfully connectes to mongodb')
    } finally {
      // await client.close();
    }
  }

  run().catch(console.dir);

app.listen(port, () => {
  console.log(`https://www.localhost.${port}`);
}); 

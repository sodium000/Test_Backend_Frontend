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

const user = [
  {
    id: 1,
    name: "tonmoy",
    email: "tonmoy@gmail.com",
  },
  {
    id: 2,
    name: "imtiaz",
    email: "imtiaz@gmail.com",
  },
  {
    id: 3,
    name: "sujon",
    email: "sujon@gmail.com",
  },
];

app.get("/user", (req, res) => {
  res.send(user);
});

app.post('/user',(req,res)=>{
  const newUser = req.body
  newUser.id= user.length + 1;
  user.push(newUser);
  res.send(newUser)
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
        await client.db("admin").command({ ping:1 });
        console.log('pinged your deployment.You successfully connectes to mongodb')
    } finally {
      await client.close();
    }
  }

  run().catch(console.dir);

app.listen(port, () => {
  console.log(`https://www.localhost.${port}`,user);
}); 

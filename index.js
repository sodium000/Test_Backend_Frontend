const express = require("express");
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
})

app.listen(port, () => {
  console.log(`https://www.localhost.${port}`,user);
}); 

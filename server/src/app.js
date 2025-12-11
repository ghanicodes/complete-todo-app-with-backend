const express = require("express");
const app = express();
const cors = require("cors");
app.use(express.json());
app.use(cors());

const { MongoClient, ObjectId } = require("mongodb");
const url ="mongodb+srv://abdulghani:ghanibhai123@cluster.7nsrqye.mongodb.net/?appName=Cluster";
const client = new MongoClient(url);

// console.log(client);
const dbName = "firstcollection";
let collection;

async function connectdb() {
  await client.connect();
  const db = client.db(dbName);
  collection = db.collection("documents");
}
connectdb()
  .then(() => {
      console.log("Connected successfully to MongoDB");
    // Server running
    app.listen(3000, () => {
      console.log("Server is running on 3000 port");
    });
  })
  .catch((err) => {
    console.log("Error connecting to Database", err);
  });

// =============Routes===============//

//    Add Data
app.post("/add", async (req, res) => {
  const result = await collection.insertOne(req.body);
  console.log("Add Data Successfully =====>", result);
  res.send({ message: "Add Data Successfully =====>", result });
});

// Get Data
app.get("/getdata", async (req, res) => {
  const data = await collection.find().toArray();
  console.log("Found documents =>", data);
  res.json(data);
});

// update Data 
app.put("/updatetodo/:id", async (req, res)=>{
     const id = req.params.id;
    const updatedata = await collection.updateOne(
      {_id: new ObjectId(id)},
      {$set: req.body} );
   
  res.send({ message: "Updated", updatedata });
       console.log(id);
       console.log(updatedata);
       
});

// Delete Data 
app.delete("/deletetodo/:id", async (req, res)=>{
     const id = req.params.id;
     const deleteResult = await collection.deleteOne({_id: new ObjectId(id)})
     console.log('Deleted documents =>', deleteResult);
     res.send({ message: 'Deleted documents =>', deleteResult })
})

//   Home Page
app.get("/", (req, res) => {
  res.send("This is Home Page");
});

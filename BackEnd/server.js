const express = require('express');
const app = express();
const mongoose = require('mongoose');
const taskRoutes = require("./Routes/taskRoutes");
const authRoutes = require("./Routes/authRoutes");
const cors = require("cors");
const dotenv = require('dotenv');
const Task = require('./models/Tasks');

const auth = require("./middlewares/auth");
const errorHandler = require("./middlewares/errorHandler");
app.use(express.json()); 
/* const { MongoClient } = require("mongodb"); */
dotenv.config();

const port = 5000;
/* const client = new MongoClient(process.env.MONGO_URI); */
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use('/API/Tasks', auth, taskRoutes);


app.use("/api", authRoutes);

app.use(errorHandler); 

const run = async () => {
    mongoose.connect(process.env.MONGO_URI).then(
        /* console.log('gggg', await Task.find()), */
        console.log('connexion à mongodb établie.'),
        app.listen(port,
            () => { console.log(`serveur démarré sur le port ${port}`) }
        )
    ).catch((error) => {
        console.error('connexion à mongodb échouée.', error)
    })
}
run();


/* const connected = async () => {
    await client.connect();

    const dbName = "TaskMe";
    const collectionName = "tasks";

    const database = client.db(dbName);
    const collection = database.collection(collectionName);

    const task = await collection.findOne({ taskName: "Livraison à Casablanca" });

    if (!task) {
        console.log("Task not found");
    } else {
        console.log(task.taskStatus);
    }
};

connected() */
app.listen(port, () =>
    console.log(`serveur démarré sur le port ${port}`)
);

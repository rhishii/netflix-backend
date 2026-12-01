const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
require("dotenv").config();
const { ensureGamesSeeded } = require("./seedGames");

const app=express();
app.use(express.json());
app.use(cors());
app.use("/assets", express.static(path.join(__dirname, "../react-ds/src/assets")));

mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log("MONGO DB connected");
    try {
      const inserted = await ensureGamesSeeded(GameModel);
      if (inserted > 0) {
        console.log(`Seeded ${inserted} games into MongoDB`);
      }
    } catch (seedErr) {
      console.error("Games auto-seed error:", seedErr.message);
    }
  })
  .catch((err) => console.log(err));

const MoviesSchema = new mongoose.Schema({
        name:String,
        video:String,
        desc:String,
        cast:String,
        genre:String,
        cover:String,
        poster:String,
        rating:String,
        year:String,
        type:{
            type:String,
            enum:["movie","tv"],
            default:"movie"
        },
});

const UserSchema = new mongoose.Schema({
    username:String,
    email:String,
    password:String,
})

const GameSchema = new mongoose.Schema({
    name:String,
    genre:String,
    rating:String,
    year:String,
    desc:String,
    poster:String,
    cover:String,
    gameKey:String,
    badge:String,
});

const MovieModel = mongoose.model("movies",MoviesSchema);
const UserModel=mongoose.model("users",UserSchema);
const GameModel = mongoose.model("games", GameSchema);

app.post("/login",async(req,res)=>{
    try {
        const{email,password} = req.body;
        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(404).json({message:"user not found"});
        }
        const match=await bcrypt.compare(password,user.password);
        if(!match){
            return res.status(401).json({message:"incorrect password"}); 
        }
        res.json({message:"login succesful"});
    } catch (error) {
        res.status(500).json(error);
    }
})

app.post("/signup",async(req,res)=>{
    try{
        const{email,password,username}=req.body;
        const hashpass = await bcrypt.hash(password,10);
        const user = new UserModel({
            username:username,
            email:email,
            password:hashpass
        });
        await user.save();
        res.json({message:"user added"});
    } catch (error) {
        res.status(500).json(error);
    }
})

app.get('/movies',async(req,res)=>{
    try {
        const movie_ind=await MovieModel.find();
        res.json(movie_ind)
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch movies", error: error.message });
    }
})

app.get("/games", async (req, res) => {
    try {
        const games = await GameModel.find();
        res.json(games);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch games", error: error.message });
    }
});

app.get("/test",(req,res) => {
    console.log("Test OK");
    res.send("Test OK");
})

app.listen(3000,()=>{
    console.log("Port running at 3000");
});
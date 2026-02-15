require('dotenv').config();
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const app = express()
app.use(cors())

app.use(express.json())
const Profile= require('./models/db')

const PORT= process.env.PORT || 3000;
const DB_URI= process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/CRUD'

mongoose.connect(DB_URI).then(
    ()=>{
        console.log('Connected to Mongodb')
    }).catch(
    err=>console.log(err)
);

app.post('/add-profile', async(req, res)=>{
    const profile= new Profile(req.body);
    await profile.save();
    res.status(200).json('Data added to database');
    console.log('Data added to database');
});

app.get('/show-profile',async (req, res)=>{
    const profile= await Profile.find();
    res.status(200).json(profile)
    console.log('Data fetched Successfully');
});

app.get('/show-profile/:id', async(req, res)=>{
    const profile= await Profile.findById(req.params.id);
    res.status(200).json(profile);
})

app.put('/update-profile-show/:id',async(req, res)=>{
    const profile= await Profile.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.status(200).json(profile);
    console.log('Data updated successfully');
});

app.delete('/delete-profile-show/:id', async(req, res)=>{
    const profile= await Profile.findByIdAndDelete(req.params.id, req.body, {new:true});
    res.status(200).json('data is deleted successfully');
    console.log('Data is deleted Successfully');
});

app.listen(PORT,'0.0.0.0', ()=>{
    console.log(`Connected to Server Successfully ${PORT}`);
});



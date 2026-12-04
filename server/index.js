const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors({
  origin: [
    "http://localhost:5173", 
    "https://elmahospital.co.ke"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
require('dotenv').config();
const users=require("./routes/authentication")
const details=require("./routes/details")
const PORT = process.env.PORT ||2000;
app.use(express.json());  
app.use('/users',users);
app.use('/details',details);
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

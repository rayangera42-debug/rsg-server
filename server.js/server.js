const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req,res)=>res.send('RSG Server Running'));
app.get('/api/status', (req,res)=>res.json({ok:true}));
const PORT = env.env.PORT || 3000;
app.listen(PORT, ()=>console.log('Running on '+PORT));

const express = require('express')
const PORT = 8000;

const app = express();

app.get('/',(req,res) => {
    res.json({
        status : "Sucess",
        message : "Hello from express server"
    })
});

app.listen(PORT , () => {
    console.log(`Server listening on Port ${PORT}`);
});

// Node version v24.11.1
// npm version 11.6.2
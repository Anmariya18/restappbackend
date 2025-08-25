// import express
const express = require('express')

// import cors
const cors = require('cors')

// Create application
const emsServer = express()

// using cors to connecting frontend part
emsServer.use(cors({origin:'https://localhost:3000'
}))

// create middleware for parsing json data
ensServer.use(express.json())

// define port number
emsServer.listen(8000,()=>{
      console.log("EMS SERVER listening on port 8000");
})

const express = require("express")
const app = express()
const cors = require("cors");

require("./db/connection")


app.use(cors());
app.use(express.json())

app.get("/",(req,res)=>{
    res.send("server is running")
})
app.use("/api/user", require("./routes/userRoutes"))
app.use("/api/employee", require("./routes/employeeRoutes"))
app.use("/api/leads", require("./routes/leadRoutes"));

app.listen(5000,()=>{
    console.log("server is running on port 5000")
})

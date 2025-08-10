const express = require ("express");
const dotenv = require ("dotenv");
const cors = require ("cors");
const connectDB = require ("./config/db");
const categorizeRoutes = require("./routes/categorizeRoutes");
const clozeRoutes = require("./routes/clozeRoutes");
const comprehensionRoutes = require("./routes/comprehensionRoutes");
const formRoutes = require("./routes/formRoutes");



dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/categorize", categorizeRoutes);
app.use("/api/cloze", clozeRoutes);
app.use("/api/comprehension", comprehensionRoutes);
app.use("/api/forms", formRoutes);

app.get("/",(req, res) => 
    res.send("API is running")
);





const PORT = process.env.PORT || 5000;
app.listen(PORT , () =>
    console.log(`Server is running on port ${PORT}`)
);
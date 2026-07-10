const express = require("express");
const path = require("path");
const dotenv = require("dotenv")
const cors = require("cors");
const {GoogleGenAI}=require("@google/genai")
dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "../public")));

// Gemini Client
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

// route
app.post("/ask",async (req, res) => {

console.log("Gemini route called");

 try{
    const {question} = req.body;
    console.log("Question:", question);
    if(!question){
        return res.status(400).json({
            answer:"please enter something"
        })
    }
    const result = await ai.models.generateContent({
       model:"gemini-2.5-flash",
       contents:question,
    })
     res.json({
            answer: result.text,
        });
        console.log(result.text)

 }catch(error){
    console.error("gemini error",error)
    res.status(500).json({
        answer:error.message
    })
 }

});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

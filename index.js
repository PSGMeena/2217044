const express = require("express");
const { url } = require("inspector");
const { register } = require("module");
const app = express();
const PORT = 200;
app.get("/", (req, res) => {
  res.send("Hello, Express is running correctly!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// const express=require("express");
// const app =express();
// const PORT=1000;
// const fs=require("fs");
// function logtofile(req, res, next) {
//     const logEntry=`${new Date().toISOString()} ${req.method} ${req.originalUrl}\n`;
//     fs.appendFileSync("42b49ac2-c52b-4859-a513-5de2a99282bc", logEntry);
//     next();
// }
// app.use(logtofile);
// app.use(express.json());
// const urlDatabase={}; 
// function generateCode() {
//     let code;
//     do {
//         code=Math.random().toString(32).substring(2, 8);
//     } while (urlDatabase[code]);
//     return code;}
//     function isValidShortcode(code) {
//     return /^[a-zA-Z0-9]{4,16}$/.test(code);
// }app.post("/shorten",(req,res)=>{
//     const { url, validity, shortcode } = req.body;
//     if (!url) return res.status(400).json({ error: "URL required" });
//     let code=shortcode;
//     if (code) {
//         if (!isValidShortcode(code)) {
//         return res.status(400).json({ error: "Invalid shortcode. Use 4-16 alphanumeric characters." });
//         }
//         if (urlDatabase[code]) {
//         return res.status(409).json({ error: "Shortcode already exists." });
//         }
//     } else {
//         code=generateCode();
//     }

//     const minutes=validity && Number.isInteger(validity)?validity: 30 ;
//     const expiresAt=Date.now()+minutes*60*1000;
//     urlDatabase[code] = { url, expiresAt };
//     res.json({ shortUrl:`http://localhost:${PORT}/${code}`,expiresAt });
// });
// app.get("/:code", (req, res) => {
//     if (!isValidShortcode(req.params.code)) {
//         return res.status(400).send("Invalid shortcode format");
//     }
//     const entry = urlDatabase[req.params.code];
//     if (!entry) return res.status(404).send("Short URL not found");
//     if (Date.now() > entry.expiresAt) return res.status(410).send("Short URL expired");
//     res.setHeader("cache-control","no-store");
//     res.set
//     res.setHeader("loaction",entry.url);
//     res.redirect(entry.url);
// });

// app.get("/", (req, res) => {
//     res.send("URL Shortener Microservice is running!");
// });
// app.listen(PORT,() => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });
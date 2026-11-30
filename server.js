import express from 'express';
const app = express();
app.use(express.json());

const port = 3000;

app.get("/", (req, res) => {
    res.status(200).json({
        message: "App is running"
    })
});

app.listen((port), () => {
    console.log(`app is running on http://localhost:${port}`);
})
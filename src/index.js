import express from 'express';
import notesRoutes from './routes/notes.routes.js'

const app = express();
const port = 8000;


app.get('/', (req, res) => {
  res.send('Hello World!');
  console.log("Hello world")
});

app.use(express.json());

app.use("/notes", notesRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: {message: `Route '${req.originalUrl}' not found`}
    });
});

app.listen(port,()=>{
    console.log(`app is running on PORT: ${port}`)
})
import express from 'express';
import notesRoutes from './routes/notes.routes.js'
import requestLogger from './middleware/requestLogger.js'
import notFoundHandler from './middleware/notFoundHandler.js'
import errorHandler from './middleware/errorHandler.js'

const app = express();
const port = 8000;


app.get('/', (req, res) => {
  res.send('Hello World!');
  console.log("Hello world")
});

app.use(requestLogger);
app.use(express.json());

app.use("/notes", notesRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

app.listen(port,()=>{
    console.log(`app is running on PORT: ${port}`)
})
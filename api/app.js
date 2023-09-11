import Express from "express";
import mongoose from "mongoose";
import messagesRoutes from "./routes/message.js";
import fgRoutes from "./routes/facegame.js";
import userRoutes from "./routes/user.js";
import tdlRoutes from "./routes/task.js";

const app = Express();
app.use(Express.json());
mongoose.connect('mongodb+srv://Jubiko:jubikomegauser@trombinoscopemobileapp.gk9mj6t.mongodb.net/?retryWrites=true&w=majority',
  { useNewUrlParser: true,
    useUnifiedTopology: true })
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch(() => console.log('Connexion à MongoDB échouée !'));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH');
  next();
});

app.use("/api/user", userRoutes);
app.use("/api/message", messagesRoutes);
app.use("/api/facegame", fgRoutes);
app.use("/api/todolist", tdlRoutes);

export default app;

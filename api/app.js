import Express from "express";
import mongoose from "mongoose";
import isAuth from "./middleware/auth.js";
import messagesRoutes from "./routes/message.js";
import fgRoutes from "./routes/facegame.js";
import userRoutes from "./routes/user.js";
import taskRoutes from "./routes/task.js";
import bdRoutes from "./routes/birthday.js";
import newsRoutes from "./routes/news.js";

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
app.use("/api/message", isAuth, messagesRoutes);
app.use("/api/facegame", isAuth, fgRoutes);
app.use("/api/task", isAuth, taskRoutes);
app.use("/api/birthday", isAuth, bdRoutes);
app.use("/api/news", isAuth, newsRoutes);

export default app;

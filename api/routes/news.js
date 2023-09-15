import Express from "express";
import News from "../models/news.js";
import User from "../models/user.js";

const router = Express.Router();

router.get('/', async (req, res, next) => {
  try {
    const news = await News.find();
    res.status(200).json(news);
    console.log('DONE: GET /api/news');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.post('/', async (req, res, next) => {
  try {
    const news = new News({
      ...req.body
    })
    news.save();
    const users = await User.find();
    users.forEach(async user => await User.updateOne({ userId: user.userId }, { notifications: user.notifications + 1 }))
    res.status(200).json({ message: "News reçue" });
    console.log('DONE: POST /api/news');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

export default router;

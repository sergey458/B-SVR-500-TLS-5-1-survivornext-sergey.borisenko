import Express from "express";
import Message from "../models/message.js";

const router = Express.Router();

router.get('/', async (req, res, next) => {
  try {
    const messages = await Message.find();
    res.status(200).json(messages);
    console.log('DONE: GET /api/message');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.post('/', (req, res, next) => {
  try {
    const message = new Message({
      ...req.body
    })
    message.save();
    res.status(200).json({ message: "Message reçu" });
    console.log('DONE: POST /api/message');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

export default router;

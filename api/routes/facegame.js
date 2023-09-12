import Express from "express";
import Facegame from "../models/facegame.js";
import User from "../models/user.js";

const router = Express.Router();

router.get('/', async (req, res, next) => {
  try {
    const facegame = await Facegame.find();
    res.status(200).json(facegame[0]);
    console.log('DONE: GET /api/facegame');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.post('/', async (req, res, next) => {
  try {
    const facegame = await Facegame.find();
    const { name, id } = req.body;
    if (name == facegame[0].name) {
      res.status(200).json({ done: true });
      const user = User.findOne({ id });
      user.updateOne({ id }, { ...user, playedFG: true })
    } else
      res.status(200).json({ done: false });
    console.log('DONE: GET /api/facegame');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
})

export default router;

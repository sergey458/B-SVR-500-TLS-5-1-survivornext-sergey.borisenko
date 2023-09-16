import Express from "express";
import User from "../models/user.js";
import { getEmployee } from "../utils/masurao.js";

const router = Express.Router();

router.get('/', async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const users = [];
    users.push(await getEmployee(token, 7));
    // const date = new Date();
    // let closest = users[0];
    // users.forEach(user => {
    //   let monthD = date.getUTCMonth();
    //   let monthOne = new Date(closest.birth_date).getUTCMonth();
    //   let monthTwo = new Date(user.birth_date).getUTCMonth();
    //   let deltaMOne = monthOne - monthD;
    //   let deltaMTwo = monthTwo - monthD;
    //   if (deltaMOne < 0)
    //     deltaMOne += 12;
    //   if (deltaMTwo < 0)
    //     deltaMTwo += 12;
    //   if (deltaMTwo < deltaMOne)
    //     closest = user;
    //   else if (deltaMOne == deltaMTwo) {
    //     let dayD = date.getUTCDate();
    //     let dayOne = new Date(closest.birth_date).getUTCDate();
    //     let dayTwo = new Date(user.birth_date).getUTCDate();
    //     let deltaDOne = dayOne - dayD;
    //     let deltaDTwo = dayTwo - dayD;
    //     if (deltaDOne < 0 && deltaMOne == 0)
    //       deltaDOne += 365;
    //     if (deltaDTwo < 0 && deltaMTwo == 0)
    //       deltaDTwo += 365;
    //     if (deltaDTwo < deltaDOne)
    //       closest = user;
    //   }
    // });
    const formatted = { id: users[0].id, name: `${users[0].name} ${users[0].surname}`, birth_date: users[0].birth_date };
    console.log('DONE: GET /api/birthday');
    res.status(200).json(formatted);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

export default router;

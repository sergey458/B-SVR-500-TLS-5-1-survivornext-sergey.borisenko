import Express from "express";
import User from "../models/user.js";
import { getEmployee, getEmployees, getLeaders, getMe, postLogin } from "../utils/masurao.js";
import isAuth from "../middleware/auth.js";

const router = Express.Router();

router.get('/', isAuth, async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const employees = await getEmployees(token);
    const users = await User.find();
    const formatted = employees.map((element, index) => {
      const { _id, userId, connected, playedFG } = users[index];
      return { ...element, _id, userId, connected, playedFG };
    });
    res.status(200).json(formatted);
    console.log('DONE: GET /api/user');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.get('/me', async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const employee = await getMe(token);
    const { id } = employee;
    const user = await User.findOne({ userId: id });
    const { _id, userId, connected, playedFG } = user;
    const formatted = { ...employee, _id, userId, connected, playedFG };
    res.status(200).json(formatted);
    console.log(`DONE: GET /api/user/me/${id}`);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const { id } = req.params;
    const employee = await getEmployee(token, id);
    const user = await User.findOne({ userId: id });
    const { _id, userId, connected, playedFG } = user;
    const formatted = { ...employee, _id, userId, connected, playedFG };
    res.status(200).json(formatted);
    console.log(`DONE: GET /api/user/${id}`);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.get('/leaders', async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const employee = await getLeaders(token);
    const user = await User.findOne({ userId: id });
    const { _id, userId, connected, playedFG } = user;
    const formatted = { ...employee, _id, userId, connected, playedFG };
    res.status(200).json(formatted);
    console.log(`DONE: GET /api/user/me/${id}`);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const token = await postLogin(req.body);
    res.status(200).json(token);
    console.log('DONE: POST /api/user/login');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.get('/status/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await User.updateOne({ userId: id }, { connected: true });
    res.status(200).json({ message: "Status mis à jour" });
    console.log(`DONE: GET /api/user/status/${id}`);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.get('/disconnect/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await User.updateOne({ userId: id }, { connected: false });
    res.status(200).json({ message: "Status mis à jour" });
    console.log(`DONE: GET /api/user/disconnect/${id}`);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

export default router;

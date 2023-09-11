import Express from "express";
import User from "../models/user.js";
import fetch from "node-fetch";

const router = Express.Router();

router.get('/', async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const result = await fetch('https://masurao.fr/api/employees', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Group-Authorization': '8rWfr_UZvzXrP1PhtkEWDqgYJXdm1fzN',
        Authorization : 'Bearer ' + token
      }
    });
    if (result.status == 200) {
      const data = await result.json();
      const employees = await User.find();
      const formatted = data.map((element, index) => {
        const { _id, userId, connected, playedFG } = employees[index];
        return { ...element, _id, userId, connected, playedFG };
      });
      res.status(200).json(formatted);
    } else {
      res.status(result.status).json({ error: result.statusText });
    }
    console.log('DONE: GET /api/user');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const result = await fetch('https://masurao.fr/api/employees/login', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Group-Authorization': '8rWfr_UZvzXrP1PhtkEWDqgYJXdm1fzN',
      },
      body: JSON.stringify({
        ...req.body
      })
    });
    if (result.status == 200) {
      const data = await result.json();
      res.status(200).json(data);
    } else {
      console.log(result.statusText);
      res.status(result.status).json({ error: result.statusText });
    }
    console.log('DONE: POST /api/user/login');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const { id } = req.params;
    const result = await fetch(`https://masurao.fr/api/employees/${id}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Group-Authorization': '8rWfr_UZvzXrP1PhtkEWDqgYJXdm1fzN',
        Authorization: 'Bearer ' + token
      }
    });
    if (result.status == 200) {
      const data = await result.json();
      const employee = await User.findOne({ userId: id });
      const { _id, userId, connected, playedFG } = employee;
      const formatted = { ...data, _id, userId, connected, playedFG };
      res.status(200).json(formatted);
    } else {
      res.status(result.status).json({ error: result.statusText });
    }
    console.log(`DONE: GET /api/user/${id}`);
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

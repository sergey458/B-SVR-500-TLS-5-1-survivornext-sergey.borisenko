import Express from "express";
import Task from "../models/task.js";

const router = Express.Router();

router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
    console.log('DONE: GET /api/task');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.post('/', (req, res, next) => {
  try {
    const task = new Task({
      ...req.body
    })
    task.save();
    res.status(200).json({ message: "Task reçue" });
    console.log('DONE: POST /api/task');
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    console.log('id', id);
    await Task.deleteOne({ _id: id });
    res.status(200).json({ message: "Task supprimée" });
    console.log(`DONE: POST /api/task/${id}`);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error });
  }
})

export default router;

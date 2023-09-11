import mongoose from "mongoose";

const { Schema, model } = mongoose;

const toDoListSchema = Schema({
    assignedId: { type: Number, required: true },
    createdBy: { type: Number, required: true },
    task: { type: String, required: true }
});

export default model('ToDoList', toDoListSchema);

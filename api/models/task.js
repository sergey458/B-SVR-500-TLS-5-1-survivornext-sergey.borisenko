import mongoose from "mongoose";

const { Schema, model } = mongoose;

const taskSchema = Schema({
    assignedId: { type: Number, required: true },
    createdBy: { type: Number, required: true },
    text: { type: String, required: true }
});

export default model('Task', taskSchema);

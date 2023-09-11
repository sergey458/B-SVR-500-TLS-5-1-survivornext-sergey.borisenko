import mongoose from "mongoose";

const { Schema, model } = mongoose;

const messageSchema = Schema({
    userId: { type: Number, required: true },
    text: { type: String, required: true }
});

export default model('Message', messageSchema);

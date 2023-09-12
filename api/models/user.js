import mongoose from "mongoose";

const { Schema, model } = mongoose;

const userSchema = Schema({
    userId: { type: Number, required: true },
    description: { type: String, required: false },
    connected: { type: Boolean, default: false, required: true },
    playedFG: { type: Boolean, default: false, required: true }
});

export default model('User', userSchema);

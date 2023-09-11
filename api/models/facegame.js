import mongoose from "mongoose";

const { Schema, model } = mongoose;

const facegame = Schema({
    userId: { type: Number, required: true },
    name: { type: String, required: true }
});

export default model('Facegame', facegame);

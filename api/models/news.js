import mongoose from "mongoose";

const { Schema, model } = mongoose;

const newsSchema = Schema({
    userId: { type: Number, required: true },
    userName: { type: String, required: true },
    text: { type: String, required: true },
    image: { type: String, required: true },
    title: { type: String, required: true }
});

export default model('News', newsSchema);

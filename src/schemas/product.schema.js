import { Schema, model } from "mongoose";

const productSchema = new Schema({
    name: {
        type: String,
        unique: true,
        required: true
    },
    price: {
        type: String,
        required: true
    },
    category: {
        type: Schema.Types.ObjectId, ref: 'category',
        required: true
    },
    image: {
        type: String,
        required: true
    }
}, {
    versionKey: false,
    timestamps: true
})
export default model("product", productSchema);
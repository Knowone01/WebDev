import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
    amount: { type: Number, required: true, min: 1 },
    category: { type: String, required: true },
    description: { type: String, default : "" },
    date: { type: Date},
    paymentMethod: { type: String, required: true },

},
    {timestamps : true}
);
export const Expense = mongoose.model('Expense', expenseSchema);
export async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
    
}
export async function disconnectDB() {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
}

export async function createData(data) {
    await Expense.create(data);
}
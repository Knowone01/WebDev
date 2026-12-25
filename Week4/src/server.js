import { app } from "./app.js";
import { connectDB } from './store.mongo.js';

const port = process.env.PORT ?? 3000;
await connectDB();
app.listen(port, (err) => {
    if (err) throw err;
    console.log(`API on http://localhost:${port}`);
});
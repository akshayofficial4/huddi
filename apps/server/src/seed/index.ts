import "dotenv/config";
import { connectDB } from "../config/db";
import { seedInterests } from "./interests";

const runSeed = async (): Promise<void> => {
    await connectDB();
    await seedInterests();

    process.exit(0);
};

runSeed();

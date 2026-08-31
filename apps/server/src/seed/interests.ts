import { Interest } from "../models/Interest";

const interests = [
     {
        code: 1001,
        name: "Programming",
        slug: "programming",
    },
    {
        code: 1002,
        name: "Gaming",
        slug: "gaming",
    },
    {
        code: 1003,
        name: "Football",
        slug: "football",
    },
    {
        code: 1004,
        name: "Music",
        slug: "music",
    },
    {
        code: 1005,
        name: "Movies",
        slug: "movies",
    },
    {
        code: 1006,
        name: "Photography",
        slug: "photography",
    },
    {
        code: 1007,
        name: "Travel",
        slug: "travel",
    },
    {
        code: 1008,
        name: "Books",
        slug: "books",
    },
    {
        code: 1009,
        name: "Fitness",
        slug: "fitness",
    },
    {
        code: 1010,
        name: "Technology",
        slug: "technology",
    },
]

export const seedInterests = async (): Promise <void> => {
   for (const interest of interests) {
    await Interest.updateOne(
        {code: interest.code },
        { $set: interest },
        { upsert: true },

    );
   }
   console.log("Interests seeded successfully");
};
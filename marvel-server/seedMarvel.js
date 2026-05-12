import mongoose from "mongoose";
import dotenv from "dotenv";
import MarvelCharacter from "./models/MarvelCharacter.js";

dotenv.config();

// Connect to MongoDB
await mongoose.connect(process.env.DB_CONNECTION_STRING);

const characters = [
  {
    id: 1,
    name: "Iron Man",
    description: "Genius billionaire in powered armor suit.",
    image: "https://example.com/ironman.jpg"
  },
  {
    id: 2,
    name: "Captain America",
    description: "Super soldier with vibranium shield.",
    image: "https://example.com/captain.jpg"
  },
  {
    id: 3,
    name: "Thor",
    description: "God of Thunder from Asgard.",
    image: "https://example.com/thor.jpg"
  },
  {
    id: 4,
    name: "Hulk",
    description: "Green rage monster.",
    image: "https://example.com/hulk.jpg"
  },
  {
    id: 5,
    name: "Spider-Man",
    description: "Friendly neighborhood hero.",
    image: "https://example.com/spiderman.jpg"
  }
];

try {
  await MarvelCharacter.deleteMany();
  await MarvelCharacter.insertMany(characters);

  console.log("Marvel characters inserted successfully!");
  process.exit();
} catch (error) {
  console.error(error);
  process.exit(1);
}
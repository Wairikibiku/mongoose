// Person.js
const mongoose = require("./db");

// Person Schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

// Person Model
const Person = mongoose.model("Person", personSchema);

module.exports = Person;
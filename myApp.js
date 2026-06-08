const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB Atlas using the private URI from the environment.
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define the Person schema with the required fields for the checkpoint.
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

// Build the Person model from the schema so the helpers can use it.
const Person = mongoose.model("Person", personSchema);

// Create a person and save it to the database.
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "John Doe",
    age: 20,
    favoriteFoods: ["pizza", "pasta"],
  });

  person.save((err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// Create many people at once with Model.create().
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// Find all people with the provided name.
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// Find one person who likes the provided food.
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// Find one person by _id.
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// Find a person, update the favorite foods list, and save the change.
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);

    person.favoriteFoods.push("hamburger");

    person.save((saveErr, data) => {
      if (saveErr) return done(saveErr);
      return done(null, data);
    });
  });
};

// Find a person by name and update their age to 20.
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, data) => {
      if (err) return done(err);
      return done(null, data);
    },
  );
};

// Remove one person by _id.
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// Remove all people named Mary.
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// Find people who like burritos, sort, limit, and hide age.
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      if (err) return done(err);
      return done(null, data);
    });
};

module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};

const Person = require("./person");

//
// 1. CREATE & SAVE ONE RECORD
//
const person = new Person({
  name: "John",
  age: 25,
  favoriteFoods: ["pizza", "rice"],
});

/*
  Save a single document to MongoDB
  Callback returns saved document or error
*/
person.save(function (err, data) {
  if (err) return console.error(err);
  console.log("1. Saved person:", data);
});

//
// 2. CREATE MANY RECORDS
//
Person.create(
  [
    { name: "Mary", age: 22, favoriteFoods: ["pasta"] },
    { name: "Alex", age: 30, favoriteFoods: ["burger"] },
    { name: "Mary", age: 28, favoriteFoods: ["rice"] },
  ],
  function (err, people) {
    if (err) return console.error(err);
    console.log("2. Created people:", people);
  }
);

//
// 3. FIND ALL PEOPLE BY NAME
//
Person.find({ name: "Mary" }, function (err, data) {
  if (err) return console.error(err);
  console.log("3. Found people named Mary:", data);
});

//
// 4. FIND ONE PERSON BY FAVORITE FOOD
//
function findPersonByFood(food, done) {
  Person.findOne({ favoriteFoods: food }, function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

//
// 5. FIND BY ID
//
function findPersonById(personId, done) {
  Person.findById(personId, function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

//
// 6. UPDATE (FIND → EDIT → SAVE)
//
function addHamburger(personId, done) {
  Person.findById(personId, function (err, person) {
    if (err) return done(err);

    // Add new food to array
    person.favoriteFoods.push("hamburger");

    // Save updated document
    person.save(function (err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
}

//
// 7. UPDATE USING findOneAndUpdate
//
function updateAge(personName, done) {
  Person.findOneAndUpdate(
    { name: personName }, // search condition
    { age: 20 }, // update action
    { new: true }, // return updated document
    function (err, data) {
      if (err) return done(err);
      done(null, data);
    }
  );
}

//
// 8. DELETE BY ID
//
function deletePersonById(personId, done) {
  Person.findByIdAndRemove(personId, function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

//
// 9. DELETE MANY (REMOVE BY NAME)
//
function deleteMary(done) {
  Person.remove({ name: "Mary" }, function (err, result) {
    if (err) return done(err);
    done(null, result);
  });
}


function queryChain(done) {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 }) // sort alphabetically
    .limit(2) // return only 2 results
    .select("-age") // hide age field
    .exec(function (err, data) {
      if (err) return done(err);
      done(null, data);
    });
}
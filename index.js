// Mongoose Load from library
const mongoose = require('mongoose');
// Let's Connect the mongoDB
mongoose.connect("mongodb://localhost:27017/testdb")

.then(async () => {
    const Person = mongoose.model("Person", {name: String, age: Number, dept: String, city: String}, "person");

    // Insert
    await Person.create({name: "Suhaibu", age: 19, dept: "Aiml", city: "Tirupur"});
    await Person.create({name: "Selva", age: 21, dept: "Aero", city: "Puducherry"});
    await Person.create({name: "Umar", age: 23, dept: "BBA", city: "Coimbatore"});
    await Person.create({name: "Senthil", age: 25, dept: "Cse", city: "Erode"});
    console.log("Two Person Inserted");
    // Read
    const allpeople = await Person.find();
    console.log("All People: ",allpeople);
    // Update
    await Person.updateOne({name: "Suhaibu"}, {age: 20});
    console.log("Suhaibu age updated to 20");
    // Delete
    await Person.deleteOne({name: "Senthil"});
    console.log("Senthil Deleted");
    // Youngest One
    const youngest = await Person.find().sort({age: 1}).limit(1);
    console.log("Youngest One: ",youngest);
    await mongoose.disconnect();

    
})
.catch(err => console.error(err));

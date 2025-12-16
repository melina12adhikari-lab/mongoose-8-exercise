const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/Week8';

// connect to MongoDB
mongoose.connect(MONGO_URI);

// connection object
const db = mongoose.connection;

db.on('error', err => {
  console.log("Connection error:", err);
});

db.once('open', () => {
  console.log("Connected to MongoDB successfully");
});

// schema
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  Gender: String,
  Salary: Number
});

// model
const person_doc = mongoose.model(
  'modelname',
  PersonSchema,
  'personCollection'
);

/*********************************
 /*TASK 1: INSERT ONE DOCUMENT
 *********************************/
// UNCOMMENT ONLY THIS BLOCK WHEN RUNNING TASK 1

/*
const doc1 = new person_doc({
  name: 'Jacky',
  age: 36,
  Gender: 'Male',
  Salary: 3456
});

doc1.save()
  .then(doc => {
    console.log("Task 1: One document inserted");
    console.log(doc);
    mongoose.connection.close();
  })
  .catch(err => console.error(err));

/*********************************
/*
 * TASK 2: INSERT MULTIPLE DOCUMENTS
 *********************************/
// UNCOMMENT ONLY THIS BLOCK WHEN RUNNING TASK 2

/*
const manypersons = [
  { name: 'Simon', age: 42, Gender: 'Male', Salary: 3456 },
  { name: 'Neesha', age: 23, Gender: 'Female', Salary: 1000 },
  { name: 'Mary', age: 27, Gender: 'Female', Salary: 5402 },
  { name: 'Mike', age: 40, Gender: 'Male', Salary: 4519 }
];

person_doc.insertMany(manypersons)
  .then(() => {
    console.log("Task 2: Multiple documents inserted");
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
*/

/*********************************
 * TASK 3: FETCH ALL DOCUMENTS (LIMIT 5)
 *********************************/
// UNCOMMENT ONLY THIS BLOCK WHEN RUNNING TASK 3

/*
person_doc.find({})
  .limit(5)
  .then(docs => {
    console.log("Task 3: Fetching all documents (limit 5)");
    docs.forEach(doc => {
      console.log(doc.name, doc.age, doc.Salary);
    });
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
*/

/*********************************
 * TASK 4: FIND WITH FILTER
 * Gender = Female AND age > givenage
 *********************************/
// UNCOMMENT ONLY THIS BLOCK WHEN RUNNING TASK 4

/*
const givenage = 30;

person_doc.find({ Gender: 'Female', age: { $gt: givenage } })
  .sort({ Salary: 1 })
  .select('name age Salary')
  .then(docs => {
    console.log("Task 4: Filtered documents");
    docs.forEach(doc => {
      console.log(doc.name, doc.age, doc.Salary);
    });
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
*/

/*********************************
 * TASK 5: COUNT TOTAL DOCUMENTS
 *********************************/
// UNCOMMENT ONLY THIS BLOCK WHEN RUNNING TASK 5

/*
person_doc.countDocuments()
  .then(count => {
    console.log("Task 5: Total documents count =", count);
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
*/

/*********************************
 * TASK 6: DELETE DOCUMENTS
 * Delete age >= 25
 *********************************/
// UNCOMMENT ONLY THIS BLOCK WHEN RUNNING TASK 6

/*
person_doc.deleteMany({ age: { $gte: 25 } })
  .then(result => {
    console.log("Task 6: Deleted documents count =", result.deletedCount);
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
*/

/*********************************
 * TASK 7: UPDATE DOCUMENTS
 * Update salary of all females to 5555
 *********************************/
// UNCOMMENT ONLY THIS BLOCK WHEN RUNNING TASK 7

/*
person_doc.updateMany(
  { Gender: 'Female' },
  { Salary: 5555 }
)
.then(result => {
  console.log("Task 7: Updated documents count =", result.modifiedCount);
  mongoose.connection.close();
})
.catch(err => console.error(err));
*/






const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error("MONGO_URI is missing. Add your MongoDB Atlas connection string to .env");
  process.exit(1);
}

const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log("MongoDB Atlas Connected Successfully");

    const db = client.db("StudentDB");
    const students = db.collection("Students");

    // Clear the demo record so the program can be run again.
    await students.deleteMany({ studentId: 101 });

    // CREATE
    const newStudent = {
      studentId: 101,
      name: "Anusha",
      branch: "ECE",
      year: 2,
      marks: 85,
      attendance: 90,
      grade: "A"
    };

    await students.insertOne(newStudent);
    console.log("Student Inserted Successfully");

    // READ
    const records = await students.find({ studentId: 101 }).toArray();
    console.log("Student Records:", records);

    // UPDATE
    await students.updateOne(
      { studentId: 101 },
      { $set: { marks: 95, grade: "A+" } }
    );
    console.log("Student Updated Successfully");

    const updatedStudent = await students.findOne({ studentId: 101 });
    console.log("Updated Record:", updatedStudent);

    // DELETE
    await students.deleteOne({ studentId: 101 });
    console.log("Student Deleted Successfully");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await client.close();
  }
}

main();

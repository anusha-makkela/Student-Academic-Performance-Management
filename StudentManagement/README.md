# Student Academic and Performance Management System

## Aim
To design and develop a MongoDB Atlas database to maintain students' academic details and performance records using CRUD operations.

## Requirements
- Node.js
- MongoDB Atlas account and cluster
- VS Code
- Git (optional, for GitHub upload)

## Setup
1. Extract this ZIP file.
2. Open the extracted `StudentManagement` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Copy `.env.example` and rename the copy to `.env`.
6. Open `.env` and replace the sample value with your MongoDB Atlas connection string:

   ```env
   MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER/
   ```

7. In MongoDB Atlas, create a database user and allow your current IP address in Network Access. Keep your database password private.
8. Run:

   ```bash
   npm start
   ```

## Database structure
- Database: `StudentDB`
- Collection: `Students`
- Fields: `studentId`, `name`, `branch`, `year`, `marks`, `attendance`, `grade`

## CRUD operations
- Create: `insertOne()`
- Read: `find()` and `findOne()`
- Update: `updateOne()`
- Delete: `deleteOne()`

The demo removes any previous record with studentId 101 before inserting it, so repeated runs do not create duplicate demo records.

## Sample output
```text
MongoDB Atlas Connected Successfully
Student Inserted Successfully
Student Records: [...]
Student Updated Successfully
Updated Record: {... marks: 95, grade: 'A+' ...}
Student Deleted Successfully
```

## Upload to GitHub
Do not upload `.env`. The `.gitignore` file excludes it.

```bash
git init
git add .
git commit -m "Student Academic Performance Management"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

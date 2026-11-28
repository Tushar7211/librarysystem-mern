// Run: npm run test:db  -> tests insert, retrieve, delete on library_data
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const LibraryRecord = require("../models/LibraryRecord");

(async () => {
  await connectDB();
  const doc = await LibraryRecord.create({ title: "Test Book", author: "Test Author", isbn: "9780132350884", copies: 2 });
  console.log("INSERTED :", doc._id.toString());
  const found = await LibraryRecord.findById(doc._id);
  console.log("RETRIEVED:", found.title, "by", found.author);
  await LibraryRecord.findByIdAndDelete(doc._id);
  console.log("DELETED  :", (await LibraryRecord.findById(doc._id)) === null ? "yes" : "no");
  try { await LibraryRecord.create({ author: "No title" }); } catch (e) { console.log("VALIDATION WORKS:", e.message); }
  await mongoose.disconnect();
})();

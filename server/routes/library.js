const router = require("express").Router();
const auth = require("../middleware/auth");
const LibraryRecord = require("../models/LibraryRecord");

router.use(auth);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Retrieve all (optional ?q= search)
router.get("/", async (req, res) => {
  const q = req.query.q;
  const filter = q ? { $or: [{ title: new RegExp(esc(q), "i") }, { author: new RegExp(esc(q), "i") }] } : {};
  res.json(await LibraryRecord.find(filter).sort({ createdAt: -1 }));
});

// Insert
router.post("/", async (req, res) => {
  try {
    const record = await LibraryRecord.create({ ...req.body, addedBy: req.user.id });
    res.status(201).json(record);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Delete
router.delete("/:id", async (req, res) => {
  try {
    const record = await LibraryRecord.findByIdAndDelete(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Record deleted" });
  } catch (e) {
    res.status(400).json({ message: "Invalid record id" });
  }
});

module.exports = router;

const express = require("express");
const multer = require("multer");
const {
  uploadClubFile,
  scanClubFile,
  processClubFile,
  getBatchReport,
  getErrorRecords
} = require ("../controllers/uploadPanelController.js");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Upload CSV
router.post("/upload", upload.single("file"), uploadClubFile);

// Scan batch
router.post("/:batchId/:schoolId/scan", scanClubFile);

// Process batch
router.post("/:batchId/:schoolId/process", processClubFile);

// Batch report
router.get("/batches", getBatchReport);

// Download error records
router.get("/:batchId/errors", getErrorRecords);

module.exports = router;

const db = require("../db/db.js");
const csvParser = require("csv-parser");
const fs = require("fs");

exports.uploadClubFile = async (req, res) => {
  try {
    console.log("=== Starting CSV Upload Process ===");
    
    const { uploaded_by, school_id } = req.body;
    const filePath = req.file.path;
    
    console.log("Upload params:", { uploaded_by, school_id, filePath });
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.error("File does not exist:", filePath);
      return res.status(400).json({ message: "File not found" });
    }
    
    const results = [];
    const batchId = `${school_id}_${Date.now()}`;
    let rowCount = 0;

    const stream = fs.createReadStream(filePath)
      .pipe(csvParser({
        skipEmptyLines: true,
        mapHeaders: ({ header, index }) => {
          // Clean up headers by removing extra spaces and asterisks
          return header.trim().replace(/\*$/, '');
        }
      }))
      .on("headers", (headers) => {
        console.log("CSV Headers found:", headers);
      })
      .on("data", (row) => {
        rowCount++;
        console.log(`Processing row ${rowCount}:`, row);
        
        // Skip header row if it contains header names as data
        if (row.SchoolID === 'SchoolID' || Object.values(row).some(val => val && val.includes('SchoolID'))) {
          console.log("Skipping header row");
          return;
        }
        
        const processedRow = {
          school_id: row.SchoolID || row.school_id || null,
          school_club_id: row.SchoolClubID || row.school_club_id || null,
          club_name: row.StandredClubName || row.club_name || null,
          club_school_name: row.ClubSchoolName || row.club_school_name || null,
          club_description: row.ClubDescription || row.club_description || null,
          club_category_id: row.ClubCategoryID || row.club_category_id || null,
          club_status: row.ClubStatus || row.club_status || null,
          club_contact_number: row.ClubContactNumber || row.club_contact_number || null,
          club_location: row.ClubLocation || row.club_location || null,
          club_website: row.ClubWebsite || row.club_website || null,
          club_email: row.ClubEmail || row.club_email || null,
          social_links: row.SocialLinks || row.social_links || null,
          club_img_path: row.ClubImagePath || row.club_img_path || null,
          PrimarySponsor: row.PrimarySponsor || row.primary_sponsor || null,
          clubBudget: row.ClubBudget || row.club_budget || null,
          club_president_id: row.ClubPresidentID || row.club_president_id || null,
          club_president_prn: row.ClubPresidentPRN || row.club_president_prn || null,
          club_mentor_entity_id: row.ClubMentorID || row.club_mentor_entity_id || null,
          uploaded_by: uploaded_by,
          batch_id: batchId
        };
        
        console.log(`Processed row ${rowCount}:`, processedRow);
        results.push(processedRow);
      })
      .on("end", async () => {
        console.log(`=== CSV parsing complete. Total rows: ${results.length} ===`);
        
        if (results.length === 0) {
          console.log("No data found in CSV");
          return res.status(400).json({ message: "Empty CSV file or no valid data found" });
        }

        try {
          console.log("Starting database insertion...");
          let insertedCount = 0;
          
          for (let i = 0; i < results.length; i++) {
            const record = results[i];
            console.log(`Inserting record ${i + 1}:`, record);
            
            try {
              const result = await db.query(
                `INSERT INTO raw_tbl_club (
                  school_id, school_club_id, club_name, club_school_name,
                  club_description, club_category_id, club_status, club_contact_number,
                  club_location, club_website, club_email, social_links, club_img_path,
                  PrimarySponsor, clubBudget, club_president_id, club_president_prn,
                  club_mentor_entity_id, uploaded_by, batch_id
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                  record.school_id, record.school_club_id, record.club_name,
                  record.club_school_name, record.club_description, record.club_category_id,
                  record.club_status, record.club_contact_number, record.club_location,
                  record.club_website, record.club_email, record.social_links, record.club_img_path,
                  record.PrimarySponsor, record.clubBudget, record.club_president_id,
                  record.club_president_prn, record.club_mentor_entity_id, record.uploaded_by,
                  record.batch_id
                ]
              );
              
              console.log(`Record ${i + 1} inserted successfully:`, result);
              insertedCount++;
              
            } catch (recordError) {
              console.error(`Error inserting record ${i + 1}:`, recordError);
              console.error("Failed record data:", record);
              // Continue with other records
            }
          }

          console.log(`=== Database insertion complete. Inserted: ${insertedCount}/${results.length} ===`);
          
          // Insert batch information into tbl_Batch_Master
          try {
            console.log("Inserting batch master record...");
            
            const insertBatchMasterQuery = `
              INSERT INTO tbl_Batch_Master (
                batch_id, 
                input_file_name, 
                file_type, 
                uploaded_by,  
                school_id,
                num_records_uploaded, 
                num_errors_records, 
                display_table_name, 
                db_table_name,
                status, 
                uploaded_date_time,
                num_error_count,
                num_errors_scid,
                num_errors_name,
                num_errors_sprn,
                num_duplicates_record,
                num_correct_records,
                num_newrecords_inserted,
                num_records_updated,
                existing_records,
                group_member_id,
                academic_year,
                semester_type
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;

            const batchMasterValues = [
              batchId,                                    
              req.file.originalname,
              'CSV',                                      
              uploaded_by,                                
              school_id,                                  
              insertedCount,                             
              results.length - insertedCount,             
              'Club Data',                                
              'raw_tbl_club',                            
              'uploaded',                                 
              new Date(),                                 
              0,                                         
              0,                                          
              0,                                          
              0,                                  
              0,                                        
              insertedCount,                          
              insertedCount,                              
              0,                                     
              0,                                   
              0,                                   
              null,                             
              null                                                              
            ];

            console.log("Batch master query:", insertBatchMasterQuery);
            console.log("Batch master values:", batchMasterValues);

            const batchMasterResult = await db.query(insertBatchMasterQuery, batchMasterValues);
            console.log("Batch master record created successfully:", batchMasterResult);

          } catch (batchMasterError) {
            console.error("Error creating batch master record:", batchMasterError);
            console.error("Error details:", batchMasterError.message);
            console.error("SQL State:", batchMasterError.sqlState);
            console.error("Error Number:", batchMasterError.errno);
            // Don't fail the entire operation if batch master insert fails
          }
          
          res.status(200).json({
            message: "File processing complete",
            batch_id: batchId,
            total_rows_parsed: results.length,
            records_inserted: insertedCount,
            records_failed: results.length - insertedCount
          });
          
        } catch (insertErr) {
          console.error("DB Insert Error:", insertErr);
          res.status(500).json({ 
            message: "Database insert failed", 
            error: insertErr.message,
            batch_id: batchId,
            rows_parsed: results.length
          });
        }
      })
      .on("error", (parseErr) => {
        console.error("CSV Parse Error:", parseErr);
        res.status(500).json({ 
          message: "CSV parsing failed", 
          error: parseErr.message 
        });
      });

  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ 
      message: "Internal server error", 
      error: err.message 
    });
  }
};

//
// Test database connection function
//
exports.testConnection = async (req, res) => {
  try {
    console.log("Testing database connection...");
    const [result] = await db.query("SELECT 1 as test");
    console.log("Database connection successful:", result);
    
    // Test table structure
    const [tableInfo] = await db.query("DESCRIBE raw_tbl_club");
    console.log("Table structure:", tableInfo);
    
    res.status(200).json({
      message: "Database connection successful",
      test_result: result,
      table_structure: tableInfo
    });
  } catch (err) {
    console.error("Database connection failed:", err);
    res.status(500).json({
      message: "Database connection failed",
      error: err.message
    });
  }
};

//
// Scan Batch → move errors to ScanningReport
//
exports.scanClubFile = async (req, res) => {
  try {
    const { batchId } = req.params;
    console.log("Scanning batch:", batchId);

    const [rows] = await db.query("SELECT * FROM raw_tbl_club WHERE batch_id = ?", [batchId]);
    console.log(`Found ${rows.length} rows for batch ${batchId}`);
    
    const errors = [];

    for (const r of rows) {
      let errMsg = [];
      
      // Basic field validation
      if (!r.school_id) errMsg.push("Missing SchoolID");
      if (!r.club_name) errMsg.push("Missing StandredClubName");
      if (!r.club_school_name) errMsg.push("Missing ClubSchoolName");
      if (!r.club_category_id) errMsg.push("Missing ClubCategoryID");
      if (!r.club_status) errMsg.push("Missing ClubStatus");

      // Duplicate check - only if school_club_id and club_name are present
      if (r.school_club_id && r.club_name) {
        console.log(`Checking duplicate for school_club_id: ${r.school_club_id}, club_name: ${r.club_name}`);
        
        try {
          const [existingClub] = await db.query(
            "SELECT COUNT(*) as count FROM tbl_club WHERE school_club_id = ? AND club_name = ?",
            [r.school_club_id, r.club_name]
          );
          
          if (existingClub[0].count > 0) {
            console.log(`Duplicate found: school_club_id: ${r.school_club_id}, club_name: ${r.club_name}`);
            errMsg.push("Club name already uploaded - duplicate school_club_id and club_name combination");
          }
        } catch (duplicateCheckError) {
          console.error("Error checking for duplicates:", duplicateCheckError);
          errMsg.push("Error validating duplicate records");
        }
      }

      if (errMsg.length > 0) {
        errors.push({
          batch_id: batchId,
          errorText: errMsg.join(", "),
          errorCount: errMsg.length
        });
      }
    }

    if (errors.length > 0) {
      console.log(`Inserting ${errors.length} error records`);
      for (const error of errors) {
        await db.query(
          "INSERT INTO ScanningReport (batch_id, DateTimeStamp, ErrorText, ErrorCount) VALUES (?, ?, ?, ?)",
          [error.batch_id, new Date(), error.errorText, error.errorCount]
        );
      }
    }

    res.status(200).json({
      message: "Scan complete",
      batch_id: batchId,
      errors_found: errors.length,
      total_records: rows.length,
      valid_records: rows.length - errors.length,
      duplicate_records_found: errors.filter(e => e.errorText.includes("duplicate")).length
    });
  } catch (err) {
    console.error("Scan error:", err);
    res.status(500).json({ 
      message: "Internal server error", 
      error: err.message 
    });
  }
};

//
// Process batch (move valid records from raw_tbl_club → tbl_club)
//
exports.processClubFile = async (req, res) => {
  try {
    const { batchId } = req.params;
    console.log("Processing batch:", batchId);

    // First, check if there are any errors reported for this batch
    const [errorCheck] = await db.query("SELECT COUNT(*) as error_count FROM ScanningReport WHERE batch_id = ?", [batchId]);
    const hasErrors = errorCheck[0].error_count > 0;
    console.log(`Batch has ${errorCheck[0].error_count} error records`);

    if (hasErrors) {
      return res.status(400).json({ 
        error: "Batch contains validation errors. Please fix errors before processing.",
        batch_id: batchId,
        error_count: errorCheck[0].error_count
      });
    }

    // Get all rows from raw_tbl_club for this batch (only if no errors)
    const [rawRows] = await db.query("SELECT * FROM raw_tbl_club WHERE batch_id = ?", [batchId]);
    console.log(`Found ${rawRows.length} rows in raw_tbl_club for batch ${batchId}`);

    if (rawRows.length === 0) {
      return res.status(400).json({ error: "No records found in raw_tbl_club for this batch" });
    }

    // Move data from raw_tbl_club to tbl_club
    let processedCount = 0;
    for (const rawRow of rawRows) {
      try {
        console.log(`Moving record ${rawRow.id} from raw_tbl_club to tbl_club`);
        
        await db.query(
          `INSERT INTO tbl_club (
            school_id, school_club_id, club_name, club_school_name,
            club_description, club_category_id, club_status, club_contact_number,
            club_location, club_website, club_email, social_links, club_img_path,
            PrimarySponsor, clubBudget, club_president_id, club_president_entity_id,
            club_mentor_entity_id, club_president_prn, uploaded_by, batch_id, upload_date
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            rawRow.school_id, rawRow.school_club_id, rawRow.club_name,
            rawRow.club_school_name, rawRow.club_description, rawRow.club_category_id,
            rawRow.club_status, rawRow.club_contact_number, rawRow.club_location,
            rawRow.club_website, rawRow.club_email, rawRow.social_links, rawRow.club_img_path,
            rawRow.PrimarySponsor, rawRow.clubBudget, rawRow.club_president_id,
            rawRow.club_president_id, // Using same value for club_president_entity_id
            rawRow.club_mentor_entity_id, rawRow.club_president_prn,
            rawRow.uploaded_by, rawRow.batch_id, new Date()
          ]
        );
        processedCount++;
        console.log(`Successfully moved record ${rawRow.id} to tbl_club`);
        
      } catch (recordError) {
        console.error(`Error moving record ${rawRow.id} from raw_tbl_club to tbl_club:`, recordError);
        console.error("Failed record data:", rawRow);
        // Continue with other records
      }
    }

    // Update batch master status to 'processed'
    try {
      await db.query(
        "UPDATE tbl_Batch_Master SET status = 'processed', num_newrecords_inserted = ? WHERE batch_id = ?",
        [processedCount, batchId]
      );
      console.log("Updated batch master status to processed");
    } catch (updateError) {
      console.error("Error updating batch master status:", updateError);
    }

    return res.status(200).json({
      message: "Batch processed successfully - data moved from raw_tbl_club to tbl_club",
      batch_id: batchId,
      records_processed: processedCount,
      total_raw_records: rawRows.length,
      records_failed: rawRows.length - processedCount
    });
    
  } catch (err) {
    console.error("Process Error:", err);
    return res.status(500).json({ 
      error: "Error processing batch", 
      details: err.message 
    });
  }
};

//
// Batch report (summary of scanning results)
//
exports.getBatchReport = async (req, res) => {
  try {
    const { batchId } = req.params;

    const [totalRecords] = await db.query(
      "SELECT COUNT(*) as count FROM raw_tbl_club WHERE batch_id = ?",
      [batchId]
    );

    // Check if there are any errors reported for this batch
    const [errorCheck] = await db.query("SELECT COUNT(*) as error_count FROM ScanningReport WHERE batch_id = ?", [batchId]);

    // Get additional details from batch master if available
    const [batchMaster] = await db.query(
      "SELECT * FROM tbl_Batch_Master WHERE batch_id = ?",
      [batchId]
    );

    const batchInfo = batchMaster.length > 0 ? batchMaster[0] : null;

    return res.status(200).json({
      batchId,
      totalRecords: totalRecords[0].count,
      errorRecords: errorCheck[0].error_count,
      successRecords: totalRecords[0].count - errorCheck[0].error_count,
      batchMasterInfo: batchInfo
    });
  } catch (err) {
    console.error("Report Error:", err);
    return res.status(500).json({ 
      error: "Error fetching batch report", 
      details: err.message 
    });
  }
};

//
// Fetch error records
//
exports.getErrorRecords = async (req, res) => {
  try {
    const { batchId } = req.params;

    const [errors] = await db.query(
      "SELECT * FROM ScanningReport WHERE batch_id = ?",
      [batchId]
    );

    return res.status(200).json(errors);
  } catch (err) {
    console.error("Error Fetch Error:", err);
    return res.status(500).json({ 
      error: "Error fetching error records", 
      details: err.message 
    });
  }
};
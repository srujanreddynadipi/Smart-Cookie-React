const db = require('../db/db');

exports.getSponsorList = async (req, res) => {
  const { from_date, to_date, person_id, category, page = 1, limit = 10 } = req.query;
  
  let connection;
  const timeoutId = setTimeout(() => {
    console.error('Request timeout after 30 seconds');
    if (!res.headersSent) {
      return res.status(408).json({
        success: false,
        error: 'Request Timeout',
        message: 'The request took too long to process'
      });
    }
  }, 30000); // 30 second timeout

  try {
    // Validate pagination parameters
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(Math.max(1, parseInt(limit) || 50), 100); // Max 100 records per page
    const offset = (pageNum - 1) * limitNum;

    console.log(`Pagination: Page ${pageNum}, Limit ${limitNum}, Offset ${offset}`);

    // Add connection timeout
    connection = await Promise.race([
      db.getConnection(),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database connection timeout')), 10000)
      )
    ]);

    console.log('Database connection established');

    // Optimized query - avoid DISTINCT and unnecessary joins initially
    let countSql = `SELECT COUNT(*) as total FROM tbl_sponsorer sp`;
    let sql = `
      SELECT 
        sp.sp_name, sp.sp_img_path, sp.id, sp.source, sp.sp_company, sp.sp_address, sp.sp_email, sp.sp_phone, 
        sp.sp_website, sp.sp_date, sp.amount, sp.sales_person_id, sp.v_category, sp.v_responce_status, sp.comment, 
        sp.calback_date_time, sp.v_status, sp.lat, sp.lon, sp.sales_p_lat, sp.sales_p_lon, sp.entity_id, 
        sp.user_member_id, sp.platform_source, sp.app_version, sp.payment_method, sp.sp_country, 
        sp.calculated_lat, sp.calculated_lon, sp.sponsor_contribution_points_earned
      FROM tbl_sponsorer sp
    `;

    let whereConditions = [];
    let params = [];

    // Add date filters with validation
    if (from_date && to_date) {
      // Validate date format (basic check)
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(from_date) || !dateRegex.test(to_date)) {
        clearTimeout(timeoutId);
        return res.status(400).json({
          success: false,
          error: 'Invalid Date Format',
          message: 'Date should be in YYYY-MM-DD format'
        });
      }

      if (from_date === to_date) {
        whereConditions.push('sp.sp_date LIKE ?');
        params.push(`%${from_date}%`);
      } else {
        whereConditions.push('sp.sp_date BETWEEN ? AND ?');
        params.push(from_date, to_date);
      }
    } else if (from_date && !to_date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(from_date)) {
        clearTimeout(timeoutId);
        return res.status(400).json({
          success: false,
          error: 'Invalid Date Format',
          message: 'Date should be in YYYY-MM-DD format'
        });
      }
      whereConditions.push('sp.sp_date LIKE ?');
      params.push(`%${from_date}%`);
    }

    // Add person filter with validation
    if (person_id && person_id !== '') {
      if (isNaN(person_id)) {
        clearTimeout(timeoutId);
        return res.status(400).json({
          success: false,
          error: 'Invalid Person ID',
          message: 'Person ID must be a number'
        });
      }
      whereConditions.push('sp.sales_person_id = ?');
      params.push(parseInt(person_id));
    }

    // Add category filter
    if (category && category !== '' && category !== 'Select') {
      whereConditions.push('sp.v_category = ?');
      params.push(category);
    }

    // Append WHERE conditions if any exist
    const whereClause = whereConditions.length > 0 ? ' WHERE ' + whereConditions.join(' AND ') : '';
    countSql += whereClause;
    sql += whereClause;

    // Add ORDER BY and pagination
    sql += ` ORDER BY sp.id DESC LIMIT ${limitNum} OFFSET ${offset}`;

    console.log('Executing count query...');
    console.log('Count SQL:', countSql);
    
    // Get total count first (faster query)
    const countStart = Date.now();
    const [countResult] = await Promise.race([
      connection.query(countSql, params),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Count query timeout')), 10000)
      )
    ]);
    const countTime = Date.now() - countStart;
    const totalRecords = countResult[0]?.total || 0;
    console.log(`Count query returned ${totalRecords} total records in ${countTime}ms`);

    // If no records found, return early
    if (totalRecords === 0) {
      clearTimeout(timeoutId);
      
      return res.status(200).json({
        response_status: 'success',
        current_page: pageNum,
        total_records: 0,
        total_pages: 0,
        data: []
      });
    }

    console.log('Executing main query...');
    console.log('SQL:', sql);
    console.log('Params:', params);
    
    const queryStart = Date.now();
    const [rows] = await Promise.race([
      connection.query(sql, params),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Main query timeout')), 20000) // Reduced timeout since no joins
      )
    ]);
    
    const queryTime = Date.now() - queryStart;
    console.log(`Main query returned ${rows.length} rows in ${queryTime}ms`);

    // Get additional data for dropdowns with timeout
    console.log('Fetching dropdown data...');
    const [salesPersonsResult, categoriesResult] = await Promise.all([
      Promise.race([
        connection.query('SELECT person_id, p_name FROM tbl_salesperson ORDER BY p_name LIMIT 100'),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Sales persons query timeout')), 5000)
        )
      ]).catch(error => {
        console.error('Sales persons query failed:', error.message);
        return [[]]; // Return empty array if query fails
      }),
      Promise.race([
        connection.query('SELECT id, category FROM categories ORDER BY category LIMIT 100'),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Categories query timeout')), 5000)
        )
      ]).catch(error => {
        console.error('Categories query failed:', error.message);
        return [[]]; // Return empty array if query fails
      })
    ]);

    const salesPersons = salesPersonsResult[0] || [];
    const categories = categoriesResult[0] || [];

    console.log('Processing rows...');

    // Optimize row processing - reduce nested queries
    const processedRows = await Promise.all(rows.map(async (row, index) => {
      try {
        let categoryName = 'NA';
        
        if (row.v_category) {
          if (row.v_category === 'Fashion and Lifestyle') {
            categoryName = 'Fashion and Lifestyle';
          } else if (row.v_category === 'food') {
            categoryName = 'Food';
          } else {
            // Try to find category from already fetched categories first
            const foundCategory = categories.find(cat => cat.id == row.v_category);
            if (foundCategory) {
              categoryName = foundCategory.category;
            } else {
              // Only query database if not found in cached categories
              try {
                const [catResult] = await Promise.race([
                  connection.query('SELECT category FROM categories WHERE id = ?', [row.v_category]),
                  new Promise((_, reject) => 
                    setTimeout(() => reject(new Error(`Category query timeout for row ${index}`)), 2000)
                  )
                ]);
                if (catResult && catResult.length > 0) {
                  categoryName = catResult[0].category;
                }
              } catch (catError) {
                console.error(`Error fetching category for row ${index}:`, catError.message);
                categoryName = 'Unknown Category';
              }
            }
          }
        }

        // Determine registered by with error handling and caching
        let registeredBy = '';
        const sp_id = row.sales_person_id;
        const entity_id = row.entity_id;

        try {
          if (sp_id == 0 && entity_id && entity_id != 0 && entity_id != 113 && entity_id != 108) {
            registeredBy = 'suggested by ';
            if (entity_id == 103) {
              registeredBy += 'Teacher ';
              const [teacherResult] = await Promise.race([
                connection.query('SELECT t_complete_name FROM tbl_teacher LIMIT 1'),
                new Promise((_, reject) => 
                  setTimeout(() => reject(new Error('Teacher query timeout')), 2000)
                )
              ]);
              if (teacherResult && teacherResult.length > 0) {
                registeredBy += teacherResult[0].t_complete_name;
              }
            }
            if (entity_id == 105) {
              registeredBy += 'Student ';
              const [studentResult] = await Promise.race([
                connection.query('SELECT std_complete_name FROM tbl_student LIMIT 1'),
                new Promise((_, reject) => 
                  setTimeout(() => reject(new Error('Student query timeout')), 2000)
                )
              ]);
              if (studentResult && studentResult.length > 0) {
                registeredBy += studentResult[0].std_complete_name;
              }
            }
          } else if (entity_id == 113) {
            registeredBy = 'Enrolled By Cookieadmin';
          } else if (entity_id == 108) {
            registeredBy = `New Shop added by ${row.sp_name || 'Unknown'}`;
          } else if (sp_id != 0 && sp_id) {
            registeredBy = 'Enrolled By ';
            // Use cached sales persons data first
            const foundSalesPerson = salesPersons.find(sp => sp.person_id == sp_id);
            if (foundSalesPerson) {
              registeredBy += foundSalesPerson.p_name;
            } else {
              // Fallback to database query
              const [salesPersonResult] = await Promise.race([
                connection.query('SELECT p_name FROM tbl_salesperson WHERE person_id = ?', [sp_id]),
                new Promise((_, reject) => 
                  setTimeout(() => reject(new Error('Sales person query timeout')), 2000)
                )
              ]);
              if (salesPersonResult && salesPersonResult.length > 0) {
                registeredBy += salesPersonResult[0].p_name;
              }
            }
          }
        } catch (regError) {
          console.error(`Error determining registered by for row ${index}:`, regError.message);
          registeredBy = 'Unknown';
        }


        return {
          ...row,
        };
      } catch (rowError) {
        console.error(`Error processing row ${index}:`, rowError.message);
        // Return row with default values if processing fails
        return {
          ...row,
          categoryName: 'Processing Error',
          registeredBy: 'Unknown',
          pointsEarned: row.sponsor_contribution_points_earned || 0
        };
      }
    }));

    console.log('Rows processed successfully');

    // Calculate pagination metadata
    const totalPages = Math.ceil(totalRecords / limitNum);
    const hasNextPage = pageNum < totalPages;
    const hasPrevPage = pageNum > 1;

    clearTimeout(timeoutId);

    if (!res.headersSent) {
      return res.status(200).json({
        response_status: 'success',
        current_page: pageNum,
        total_records: totalRecords,
        total_pages: totalPages,
        data: processedRows
      });
    }

  } catch (error) {
    console.error('Error fetching sponsor list:', error);
    clearTimeout(timeoutId);
    
    if (!res.headersSent) {
      // Determine error type and provide appropriate response
      let errorMessage = 'Internal Server Error';
      let statusCode = 500;

      if (error.message.includes('timeout')) {
        errorMessage = 'Database operation timed out';
        statusCode = 408;
      } else if (error.message.includes('connection')) {
        errorMessage = 'Database connection failed';
        statusCode = 503;
      } else if (error.code === 'ER_BAD_FIELD_ERROR') {
        errorMessage = 'Database schema error - invalid field';
        statusCode = 500;
      } else if (error.code === 'ER_NO_SUCH_TABLE') {
        errorMessage = 'Database table not found';
        statusCode = 500;
      }

      return res.status(statusCode).json({
        response_status: 'error',
        message: errorMessage,
        error_details: error.message,
        timestamp: new Date().toISOString()
      });
    }
  } finally {
    // Ensure connection is always released
    if (connection) {
      try {
        connection.release();
        console.log('Database connection released');
      } catch (releaseError) {
        console.error('Error releasing database connection:', releaseError);
      }
    }
    clearTimeout(timeoutId);
  }
};
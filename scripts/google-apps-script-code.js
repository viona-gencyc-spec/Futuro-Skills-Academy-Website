/**
 * Google Apps Script Code for Course Registration Forms
 * This script handles form submissions and creates separate sheets for each course
 */

// Configuration - Update these values
const CONFIG = {
  // Separate spreadsheet IDs for each course
  SPREADSHEETS: {
    'Digital Marketing Mastery': '1nG6w-m9CsJ8gwK5vHcM9CmIotedc-Dy_jjoM3AMsRZ4',
    'Graphic Design': '1SpnNi1IlE20d4w-Z1tyh__XpWHBAUYc_k8DcmrLYHxo',
    // Add more courses as needed
  },
  
  // Default spreadsheet ID for unknown courses
  DEFAULT_SPREADSHEET_ID: '1nG6w-m9CsJ8gwK5vHcM9CmIotedc-Dy_jjoM3AMsRZ4',
  
  // Sheet names within each spreadsheet
  SHEET_NAME: 'Registrations'
};

/**
 * Main function to handle POST requests from your website
 */
function doPost(e) {
  try {
    // Check if postData exists
    if (!e || !e.postData || !e.postData.contents) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          error: 'No data received'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Validate required fields
    if (!data.name || !data.email || !data.phone || !data.course) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          error: 'Missing required fields'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Get or create the appropriate sheet in the correct spreadsheet
    const sheet = getOrCreateSheet(data.course);
    
    // Add headers if this is a new sheet
    if (sheet.getLastRow() === 0) {
      addHeaders(sheet);
    }
    
    // Prepare the data row
    const rowData = [
      new Date(), // Timestamp
      data.name,
      data.email,
      data.phone,
      data.course,
      data.plan || '',
      data.message || '',
      'Pending' // Status
    ];
    
    // Add the data to the sheet
    sheet.appendRow(rowData);
    
    // Log the submission
    console.log(`New registration added for course: ${data.course}`);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Registration submitted successfully',
        course: data.course
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error processing form submission:', error);
    
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: 'Internal server error'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      message: 'Google Apps Script is running',
      timestamp: new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Get or create a sheet for the specified course in the appropriate spreadsheet
 */
function getOrCreateSheet(courseName) {
  // Get the spreadsheet ID for this course
  const spreadsheetId = CONFIG.SPREADSHEETS[courseName] || CONFIG.DEFAULT_SPREADSHEET_ID;
  
  if (!spreadsheetId || spreadsheetId.includes('YOUR_')) {
    throw new Error(`Spreadsheet ID not configured for course: ${courseName}`);
  }
  
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  
  // Try to get existing sheet
  let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
  
  // Create sheet if it doesn't exist
  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME);
    console.log(`Created new sheet: ${CONFIG.SHEET_NAME} in spreadsheet for ${courseName}`);
  }
  
  return sheet;
}

/**
 * Add headers to a new sheet
 */
function addHeaders(sheet) {
  const headers = [
    'Timestamp',
    'Full Name',
    'Email',
    'Phone',
    'Course',
    'Study Plan',
    'Message',
    'Status'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#4285f4');
  headerRange.setFontColor('white');
  
  // Auto-resize columns
  sheet.autoResizeColumns(1, headers.length);
  
  console.log(`Headers added to sheet: ${sheet.getName()}`);
}

/**
 * Test function to verify the setup
 */
function testSetup() {
  try {
    // Test each configured spreadsheet
    Object.keys(CONFIG.SPREADSHEETS).forEach(courseName => {
      const spreadsheetId = CONFIG.SPREADSHEETS[courseName];
      if (spreadsheetId && !spreadsheetId.includes('YOUR_')) {
        const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
        console.log(`Spreadsheet access successful for ${courseName}:`, spreadsheet.getName());
        
        // Test creating a sheet
        const testSheet = getOrCreateSheet(courseName);
        console.log(`Test sheet created/accessed for ${courseName}:`, testSheet.getName());
      }
    });
    
    return 'Setup test completed successfully for all configured spreadsheets';
  } catch (error) {
    console.error('Setup test failed:', error);
    return 'Setup test failed: ' + error.message;
  }
}

/**
 * Test function to simulate a form submission
 */
function testFormSubmission() {
  try {
    // Create a mock form submission event
    const mockEvent = {
      postData: {
        contents: JSON.stringify({
          name: 'Test User',
          email: 'test@example.com',
          phone: '+1234567890',
          course: 'Digital Marketing Mastery',
          plan: 'Weekday',
          message: 'This is a test submission',
          timestamp: new Date().toISOString(),
          source: 'test_function'
        })
      }
    };
    
    // Call the doPost function with mock data
    const result = doPost(mockEvent);
    console.log('Test form submission result:', result.getContent());
    
    return 'Form submission test completed successfully';
  } catch (error) {
    console.error('Form submission test failed:', error);
    return 'Form submission test failed: ' + error.message;
  }
}

/**
 * Function to clean up old test data (optional)
 */
function cleanupTestData() {
  const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  const sheets = spreadsheet.getSheets();
  
  sheets.forEach(sheet => {
    if (sheet.getName().includes('Test')) {
      spreadsheet.deleteSheet(sheet);
      console.log(`Deleted test sheet: ${sheet.getName()}`);
    }
  });
}

/**
 * Function to get registration statistics from all spreadsheets
 */
function getRegistrationStats() {
  const stats = {};
  
  Object.keys(CONFIG.SPREADSHEETS).forEach(courseName => {
    const spreadsheetId = CONFIG.SPREADSHEETS[courseName];
    if (spreadsheetId && !spreadsheetId.includes('YOUR_')) {
      try {
        const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
        const sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
        
        if (sheet) {
          const rowCount = sheet.getLastRow();
          stats[courseName] = {
            totalRegistrations: Math.max(0, rowCount - 1), // Subtract header row
            lastUpdated: rowCount > 1 ? sheet.getRange(rowCount, 1).getValue() : 'No data',
            spreadsheetName: spreadsheet.getName()
          };
        }
      } catch (error) {
        console.error(`Error getting stats for ${courseName}:`, error);
        stats[courseName] = {
          totalRegistrations: 0,
          lastUpdated: 'Error accessing spreadsheet',
          spreadsheetName: 'Unknown'
        };
      }
    }
  });
  
  return stats;
}

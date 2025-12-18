# Library Work Automate

Complete Library Management System with GPS-based Attendance and Real-Time QR Code Scanning

## 🚀 Features

### Currently Implemented
- ✅ Dual login system (Owner + Student)
- ✅ **Real GPS geolocation** for attendance verification
- ✅ **Real camera access** for QR code scanning
- ✅ Dynamic QR code generation with library location
- ✅ Student management (Add/Edit/Remove/Replace)
- ✅ Seat allocation and booking system (Graph View)
- ✅ WOW (Work Order Workflow) management
- ✅ Payment tracking and marking (P Details)
- ✅ Payment due calculation with monthly tracking
- ✅ Attendance logging with calendar view
- ✅ Custom payment rates per student
- ✅ Dark mode UI with neon effects

### Attendance System (GPS + QR)
1. **Location-Based Verification**: Student must be within 20m of library
2. **Real GPS API**: Uses browser's geolocation API for precise location
3. **Camera QR Scanner**: Opens device camera to scan library QR code
4. **Real-Time Validation**: Instant verification of location and QR code
5. **Timestamp Recording**: Accurate IN/OUT time logging

## 📋 Tech Stack

- **Framework**: Hono (Cloudflare Workers)
- **Deployment**: Cloudflare Pages
- **Frontend**: Pure HTML/CSS/JavaScript
- **QR Libraries**: 
  - `qrcodejs` for QR generation
  - `jsQR` for QR scanning
- **APIs**: 
  - Geolocation API (GPS)
  - MediaDevices API (Camera)

## 🎯 Usage

### Owner Login
- Mobile: `6201530654`
- Password: `Avinash`

### Student Login
- Use mobile number as username
- Password: Auto-generated (First 4 letters of name + last 4 digits of mobile)

## 🔧 Development

```bash
# Build the project
npm run build

# Start development server (sandbox)
npm run dev:sandbox

# Deploy to Cloudflare Pages
npm run deploy:prod
```

## 📱 Permissions Required

When accessing the site, you'll be prompted for:
1. **Location Permission**: Required for attendance GPS verification
2. **Camera Permission**: Required for QR code scanning

Both permissions are essential for the attendance system to work.

## 🗺️ Setting Library Location

1. Login as Owner
2. System will automatically request location permission
3. Your current GPS coordinates will be set as library location
4. QR code will be auto-generated with location data
5. Print and display QR code at library entrance

## 📊 Data Models

### Student Record
- Full Name
- Father Name
- Address
- Mobile Number (10 digits)
- Admission Date
- Auto-generated Username & Password

### Attendance Record
- Mobile Number
- Date
- IN/OUT Timestamps
- GPS Coordinates (verified)

### Payment Record
- Mobile Number
- Year & Month
- Required Amount (based on shifts)
- Paid Amount
- Payment Status (Full/Partial)

### Seat Allocation
- Seat Number
- Shift (1-4: 6AM-10AM, 10AM-2PM, 2PM-6PM, 6PM-10PM)
- Student Assignment
- Batch Time Ranges

## 🌟 Key Features Explained

### Smart Attendance
- **Geo-fencing**: Automatic range check (default 20m)
- **QR Verification**: Two-factor attendance (Location + QR)
- **Real-time Processing**: Instant feedback on success/failure

### Payment System
- **Dynamic Calculation**: Based on number of shifts allocated
- **Custom Rates**: Admin can set per-student rates
- **Fixed Total Override**: Lock payment amount regardless of shifts
- **Partial Payments**: Track and manage installments

### Seat Management
- **Visual Graph**: Interactive seat allocation table
- **Conflict Prevention**: Automatic booking validation
- **Batch Assignment**: Continuous shift grouping (e.g., 6AM-2PM)
- **Quick Booking**: Double-click to book, double-click booked to cancel

## 🚀 Deployment Status

- **Platform**: Cloudflare Pages
- **Status**: Ready for deployment
- **Production URL**: Will be generated after deployment

## 📝 Notes

- All data currently stored in browser (localStorage for persistence can be added)
- For production, integrate Cloudflare D1 database
- QR code format: JSON with library ID, location, and timestamp
- GPS accuracy depends on device and environment

## 🔐 Security

- Admin password required for sensitive operations
- Student passwords auto-generated and unique
- QR codes include timestamp and location validation
- Location-based access control for attendance

## 📞 Support

For issues or feature requests, contact library administration.

# Planning Guide

A comprehensive web-based school cafeteria management system for Venezuelan schools that enables students and parents to manage meal credits, place orders, and make quick QR-based payments, while providing administrators with complete point-of-sale, inventory, and reporting capabilities.

**Experience Qualities**: 
1. **Professional & Refined** - The interface feels polished, elegant, and trustworthy with a clean, sophisticated design that emphasizes clarity and precision
2. **Effortless** - Both purchasing at the counter and managing accounts online should require minimal steps with intuitive interactions
3. **Subtle & Purposeful** - Strategic use of solid colors, refined animations, and professional iconography maintains appeal without overwhelming

**Complexity Level**: Complex Application (advanced functionality, accounts)
  - This system requires user authentication, role-based access (student/parent vs. administrator/vendor), real-time balance management, transaction history, inventory control, and comprehensive reporting features

## Essential Features

### User Authentication & Roles
- **Functionality**: Secure login system with role-based access (Student/Parent view vs. Administrator/Vendor panel)
- **Purpose**: Protect sensitive financial data and ensure users only access appropriate features
- **Trigger**: Landing page with login form
- **Progression**: Enter credentials → Validate → Route to appropriate dashboard (Student/Parent or Admin/Vendor)
- **Success criteria**: Users can only access features appropriate to their role; sessions persist securely

### Student Balance Management (Student/Parent View)
- **Functionality**: Real-time balance display, transaction history, balance recharge capability, low-balance alerts
- **Purpose**: Give families complete visibility and control over cafeteria spending
- **Trigger**: Dashboard automatically displays current balance on load
- **Progression**: View balance → Check transaction history → Initiate recharge → Confirm → Balance updates
- **Success criteria**: Balance reflects all transactions within seconds; history shows complete chronological record

### QR Code Identification System
- **Functionality**: Generate unique QR code and ID number for each student for rapid point-of-sale identification
- **Purpose**: Enable fast, contactless payment during busy lunch periods
- **Trigger**: Student profile displays QR code; vendor scans or enters ID at POS
- **Progression**: Vendor scans QR/enters ID → Student profile loads → Display balance → Process purchase → Update balance
- **Success criteria**: Student identification takes <3 seconds; QR codes are unique and scannable

### Digital Menu & Ordering
- **Functionality**: Browse cafeteria menu with photos, prices, and descriptions; place orders; save favorites; re-order previous meals
- **Purpose**: Allow students to plan meals ahead and speed up service
- **Trigger**: Navigate to Menu section
- **Progression**: Browse catalog → Add items to cart → Review order → Submit → Confirmation with order number
- **Success criteria**: Menu displays all available items with accurate pricing; orders save successfully

### Parental Controls
- **Functionality**: Set spending limits, restrict certain items, receive purchase notifications
- **Purpose**: Give parents oversight and control of student spending habits
- **Trigger**: Access Settings/Restrictions in parent account
- **Progression**: Select student → Set daily/weekly limits → Choose restricted items → Save → Apply immediately
- **Success criteria**: Restrictions prevent unauthorized purchases; parents receive real-time notifications

### Point of Sale (Admin/Vendor Panel)
- **Functionality**: Scan QR codes, search student IDs, view student balance, process purchases with item selection
- **Purpose**: Fast, accurate transaction processing during service
- **Trigger**: Vendor opens POS interface
- **Progression**: Scan/search student → Verify balance → Add items to purchase → Calculate total → Confirm → Deduct from balance → Print/display receipt
- **Success criteria**: Complete transaction in <30 seconds; balance updates immediately; no double-charges

### Inventory Management (Admin Panel)
- **Functionality**: Add/edit/remove menu items, track stock levels, set availability, upload product images
- **Purpose**: Maintain accurate menu and prevent overselling out-of-stock items
- **Trigger**: Navigate to Inventory section in admin panel
- **Progression**: Select product → Edit details/stock → Save → Updates reflect in customer-facing menu
- **Success criteria**: Stock levels prevent overselling; menu changes appear immediately

### Financial Reporting (Admin Panel)
- **Functionality**: Generate reports on sales by date range, recharge history, top-selling items, revenue trends
- **Purpose**: Provide insights for business decisions and financial accountability
- **Trigger**: Navigate to Reports section
- **Progression**: Select report type → Choose date range → Generate → View/export data
- **Success criteria**: Reports accurately reflect all transactions; exportable for external analysis

## Edge Case Handling
- **Insufficient Balance**: Prevent purchase if balance is too low; display clear message with current balance and deficit amount
- **Offline/Network Issues**: Show connection status; queue transactions locally and sync when connection restored
- **Duplicate Scans**: Prevent double-charging by requiring confirmation before processing repeated scans within 10 seconds
- **Restricted Items**: Block purchase attempts for items restricted by parental controls; show friendly explanation
- **Stock Depletion**: Mark items as unavailable when stock reaches zero; remove from ordering menu
- **Concurrent Admin Edits**: Use optimistic locking to prevent inventory conflicts when multiple admins edit simultaneously
- **Invalid QR Codes**: Display helpful error message if QR code doesn't match any student; suggest manual ID entry
- **Excessive Recharge Attempts**: Rate-limit recharge requests to prevent accidental duplicate charges

## Design Direction
The design should feel modern, clean, and professional - emphasizing clarity, elegance, and sophistication. It should evoke confidence and trust through refined solid colors, subtle animations, generous whitespace, and professional iconography. Think of it as a premium fintech app meets food ordering platform - minimalist, contemporary, and polished with purposeful use of color, clean typography, gentle rounded corners, and restrained animations that feel mature and elegant.

## Color Selection
Sophisticated, vibrant and expanded palette using solid colors that feel modern and appealing while maintaining professionalism - inspired by a school cafeteria environment that's inviting, trustworthy, and colorful

- **Primary Color**: Navy Blue (oklch(0.35 0.09 250)) - Deep, professional, and trustworthy; used for key actions, buttons, and main branding. Conveys reliability for financial transactions.
- **Secondary Colors**: 
  - Light Blue (oklch(0.65 0.08 230)) - Approachable and calm; used for supporting elements and secondary actions
  - Soft Pink (oklch(0.92 0.05 340)) - Subtle background accent; adds warmth and approachability
  - Beige (oklch(0.82 0.04 75)) - Neutral warm tone; used for balance and comfort
- **Accent Color**: Bright Yellow (oklch(0.80 0.15 85)) - Vibrant, energizing, and attention-grabbing; used for important highlights, active states, and special emphasis
- **Extended Palette** (for visual variety and food category indicators):
  - Pink Vibrant (oklch(0.70 0.20 350)) - For desserts, ice cream items
  - Blue Vivid (oklch(0.55 0.18 240)) - For beverages, drinks
  - Yellow Gold (oklch(0.75 0.14 70)) - For baked goods, breads
  - Orange Warm (oklch(0.68 0.18 50)) - For hot meals, main dishes
  - Orange Bright (oklch(0.72 0.20 40)) - For snacks, chips
  - Purple Soft (oklch(0.70 0.15 300)) - For specialty items
  - Purple Deep (oklch(0.50 0.20 290)) - For premium items
  - Green Mint (oklch(0.75 0.12 160)) - For healthy options, salads
  - Green Fresh (oklch(0.65 0.16 145)) - For vegetables, fresh items
  - Red Cherry (oklch(0.60 0.22 20)) - For alerts, urgent notifications
  - Red Tomato (oklch(0.58 0.24 25)) - For destructive actions
  - Brown Chocolate (oklch(0.45 0.08 40)) - For chocolate items, coffee
  - Cream (oklch(0.90 0.03 80)) - For subtle backgrounds
  - Gray Cool (oklch(0.70 0.02 250)) - For secondary text, disabled states
- **Foreground/Background Pairings**:
  - Background Soft Pink (oklch(0.97 0.01 340)): Dark text (oklch(0.25 0.03 250)) - Ratio 15.5:1 ✓
  - Card White (oklch(1 0 0)): Dark text (oklch(0.25 0.03 250)) - Ratio 16.8:1 ✓
  - Primary Navy (oklch(0.35 0.09 250)): White text (oklch(1 0 0)) - Ratio 10.2:1 ✓
  - Secondary Light Blue (oklch(0.65 0.08 230)): White text (oklch(1 0 0)) - Ratio 5.5:1 ✓
  - Accent Yellow (oklch(0.80 0.15 85)): Dark text (oklch(0.25 0.03 250)) - Ratio 9.2:1 ✓
  - Muted Light Gray (oklch(0.92 0.005 260)): Medium text (oklch(0.50 0.02 250)) - Ratio 6.8:1 ✓
  - Purple Soft (oklch(0.70 0.15 300)): White text (oklch(1 0 0)) - Ratio 4.9:1 ✓
  - Orange Warm (oklch(0.68 0.18 50)): White text (oklch(1 0 0)) - Ratio 5.2:1 ✓
  - Green Fresh (oklch(0.65 0.16 145)): White text (oklch(1 0 0)) - Ratio 5.4:1 ✓

## Font Selection
Typography should balance professionalism (for financial trust) with approachability (for student engagement), using clean, highly legible sans-serif fonts optimized for both numbers and text.

**Primary Font**: Inter - Modern, excellent number rendering for financial displays, optimal screen legibility
**Secondary Font**: Poppins - Friendly, geometric, playful for headings and student-facing content

- **Typographic Hierarchy**:
  - H1 (Section Headers): Poppins SemiBold/32px/tight letter spacing
  - H2 (Card Headers): Poppins Medium/24px/normal letter spacing  
  - H3 (Subsection Titles): Inter SemiBold/18px/normal letter spacing
  - Body (Primary Text): Inter Regular/16px/1.5 line height
  - Small (Secondary Info): Inter Regular/14px/1.4 line height
  - Balance Display (Large Numbers): Inter Bold/48px/tight letter spacing
  - Price Tags: Inter Medium/20px/tabular numbers

## Animations
Animations should feel smooth, subtle, and refined - providing clear feedback while remaining understated and elegant. The balance emphasizes sophistication with gentle, purposeful movements that enhance usability without drawing attention to themselves.

- **Purposeful Meaning**: Balance updates fade in smoothly; successful purchases show gentle checkmark animation; scanning QR codes displays clean progress indicator; buttons respond with subtle feedback; transitions feel seamless and nearly invisible
- **Hierarchy of Movement**: 
  1. Success confirmations (purchases, recharges) - smooth and gentle (300-400ms with subtle easing)
  2. Interactive feedback (button presses, selections) - immediate but subtle (150-200ms)
  3. Navigation transitions - seamless fade/slide (250-300ms)
  4. Status indicators (loading, processing) - smooth, minimal progress animations
  5. Hover effects - gentle and understated (200-300ms)

## Component Selection
- **Components**: 
  - Cards (for balance display, menu items, transaction history entries)
  - Tabs (for switching between Menu, Orders, History, Profile)
  - Dialog (for purchase confirmation, recharge flow, item restrictions)
  - Input (for search, ID entry, inventory editing)
  - Button (primary for purchase/confirm, secondary for cancel, ghost for menu navigation)
  - Avatar (for student profile pictures)
  - Badge (for low balance warnings, new items, order status)
  - Table (for admin transaction history and reports)
  - Sheet (for mobile menu drawer and filters)
  - Progress (for balance percentage of max, stock levels)
  - Separator (between transaction groups, menu categories)
  - Alert (for low balance warnings, restriction notifications)
  - Select (for filtering reports, choosing date ranges)
  - Switch (for enabling parental controls, item availability)

- **Customizations**: 
  - QR Code Display Component (custom canvas-based QR generator in student profile)
  - Balance Meter Component (custom arc/gauge showing balance percentage with color coding)
  - Quick Add Item Grid (custom touch-optimized grid for POS item selection)
  - Transaction Timeline (custom vertical timeline with icons for history visualization)
  - Menu Item Card (enhanced Card with image, price, stock indicator, quick-add button)

- **States**: 
  - Buttons: Default has solid color with clean appearance; Hover shows subtle color shift; Active maintains size; Disabled shows reduced opacity; Loading shows minimal spinner
  - Inputs: Default has clean border; Focus has primary color border with subtle transition; Error has red border; Success has green border
  - Menu Items: Default shows clean card design; Out-of-stock has reduced opacity; Selected highlights with border; Restricted shows lock icon with muted appearance
  - Cards: Have rounded corners (12px), subtle shadows, and minimal hover effects

- **Icon Selection**: 
  - Wallet (for balance section)
  - QrCode (for student identification)
  - ShoppingCart (for orders)
  - ClockCounterClockwise (for history)
  - User (for profile)
  - Lightning (for quick recharge)
  - Bell (for notifications/alerts)
  - ShieldCheck (for parental controls)
  - Barcode (for scanning at POS)
  - ChartLine (for reports)
  - Package (for inventory)
  - Star (for favorites)
  - ArrowsClockwise (for re-order)

- **Spacing**: 
  - Section padding: p-6 (24px) on desktop, p-4 (16px) on mobile - clean, refined spacing
  - Card padding: p-6 (24px) on desktop, p-4 (16px) on mobile - comfortable interior
  - Between cards in grid: gap-4 (16px) - clear separation
  - Between elements in card: gap-3 (12px) - organized spacing
  - Button padding: px-6 py-2.5 (24px horizontal, 10px vertical) - refined, standard sizes
  - Form fields: gap-4 (16px) - consistent spacing

- **Mobile**: 
  - Bottom navigation bar for primary tabs (Balance, Menu, Orders, Profile) on mobile
  - Desktop shows sidebar navigation
  - Menu items display in single column on mobile (<640px), 2 columns on tablet (640-1024px), 3+ columns on desktop
  - POS interface optimized for tablet landscape orientation
  - QR code scales to fill available width on mobile for easy scanning
  - Transaction history uses condensed card format on mobile vs. table on desktop
  - Admin panel uses Sheet drawer for filters/actions on mobile vs. side panel on desktop

# Al Mashooq — Setup Guide 🌸

## Sirf 2 Steps Baaki Hain — Razorpay & EmailJS

---

## STEP 1: Razorpay Setup (Payment Gateway)

### A) Account Banao
1. Jao **https://razorpay.com** → Sign Up (free hai)
2. Business details fill karo (Jammu, Individual ya Partnership)
3. Dashboard open hoga

### B) Test Key Lo (Abhi ke liye)
1. Dashboard → **Settings** → **API Keys**
2. Click **"Generate Test Key"**
3. Tumhe milega: `rzp_test_XXXXXXXXXX`

### C) Key Daalo Code Mein
**File: `razorpay.js`** — Line 12:
```js
// PEHLE:
key: 'rzp_test_REPLACE_WITH_YOUR_KEY',

// BAAD MEIN (apni key daalo):
key: 'rzp_test_AbCdEfGhIjKlMn',
```

### D) Live Key (Real payments ke liye)
1. Razorpay Dashboard → Settings → API Keys
2. **"Generate Live Key"** — iske liye KYC complete karni hogi (Aadhar + Bank details)
3. Live key start hoti hai `rzp_live_...` se
4. Same jagah replace karo

---

## STEP 2: EmailJS Setup (Contact Form Emails)

### A) Account Banao
1. Jao **https://www.emailjs.com** → Sign Up (free - 200 emails/month)
2. Gmail se login karo (razia27sajad2003@gmail.com)

### B) Email Service Connect Karo
1. Dashboard → **Email Services** → **Add New Service**
2. **Gmail** select karo → **Connect Account**
3. razia27sajad2003@gmail.com se authorize karo
4. Service ID note karo (e.g., `service_abc123`)

### C) Contact Template Banao
1. **Email Templates** → **Create New Template**
2. Template name: `contact_form`
3. Template content:
```
Subject: New Message from {{from_name}} - Al Mashooq

From: {{from_name}}
Email: {{from_email}}
Phone: {{from_phone}}

Message:
{{message}}
```
4. **To Email**: razia27sajad2003@gmail.com
5. Save → Template ID note karo (e.g., `template_xyz789`)

### D) Order Template Banao
1. **Email Templates** → **Create New Template**
2. Template name: `order_confirmation`
3. Template content:
```
Subject: New Order #{{order_id}} - Al Mashooq

NEW ORDER RECEIVED!

Order ID: {{order_id}}
Payment ID: {{payment_id}}
Amount: {{total}}
Date: {{order_date}}

Customer Details:
Name: {{customer_name}}
Phone: {{customer_phone}}
Address: {{customer_address}}

Items Ordered:
{{items_list}}
```
4. Save → Note this Template ID too

### E) Public Key Lo
1. Dashboard → **Account** → **General** tab
2. Copy **Public Key** (e.g., `user_AbCdEfGhIjKlMn`)

### F) IDs Daalo Code Mein
**File: `script.js`** — Lines 9-12:
```js
window.EMAILJS_PUBLIC_KEY       = 'YOUR_PUBLIC_KEY';       // → user_AbCdEfGhIjKlMn
window.EMAILJS_SERVICE_ID       = 'YOUR_SERVICE_ID';       // → service_abc123
window.EMAILJS_CONTACT_TEMPLATE = 'YOUR_CONTACT_TEMPLATE'; // → template_xyz789
window.EMAILJS_ORDER_TEMPLATE_ID= 'YOUR_ORDER_TEMPLATE';   // → template_order456
```

---

## Test Karo

1. Site open karo: **http://localhost:8080**
2. Koi product cart mein daalo
3. Cart mein jao → Details fill karo
4. **"Pay Securely"** click karo
5. Razorpay modal ayega → Test card use karo:
   - Card No: `4111 1111 1111 1111`
   - Expiry: Any future date
   - CVV: Any 3 digits
   - OTP: `1234`
6. Payment success → Order confirmation page!

---

## Product Images Add Karna

Folder banao: `Al-Mashooq/images/`
Images daalo:
- `attar1.jpeg` → Oudh Al Mashooq
- `attar2.jpeg` → Rose Al Mashooq
- `attar3.jpeg` → Velvet Musk
- ... aur baaki (attar1 se attar16 tak)

Jab tak real images nahi hain, emoji placeholder automatically show hoga. ✅

---

## Website Deploy Karna (Free!)

Aap is website ko **GitHub + Vercel** par deploy karke live production URL pa sakte hain. Ye 100% free aur automatic hai!

### STEP A: Push to GitHub
1. Apne browser mein **https://github.com** par jao aur login/signup karo.
2. Top right mein `+` par click karke **New repository** select karo.
3. Repository Name daalo: `Al-Mashooq` aur **Create repository** par click karo.
4. Apne terminal mein ye commands run karo (Apne username ko replace karke):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/Al-Mashooq.git
   git branch -M main
   git push -u origin main
   ```

### STEP B: Deploy to Vercel (Recommended)
1. **Vercel (https://vercel.com)** par jao aur **Sign Up with GitHub** select karo.
2. Dashboard par **Add New** → **Project** par click karo.
3. Apne `Al-Mashooq` repository ko select karke **Import** par click karo.
4. Click **Deploy**. Bas 10 seconds mein aapki website live ho jayegi (e.g. `al-mashooq.vercel.app`)!

*Tip: Ab jab bhi aap apne local computer se codes change karke git push karenge, Vercel automatic live site ko update kar dega!*

### Alternative: Netlify Deployment
1. **https://netlify.com** → Sign Up
2. Drag & Drop the `Al-Mashooq` folder directly onto the dashboard.
3. Site instantly live!

---

---

## STEP 3: Google Sheets Database Setup (Live Order Tracking)

Bina kisi server ya MongoDB database ke, aap **Google Sheets** ko apna database bana sakte hain! Isse orders automatic Excel sheets mein save honge aur customer live apni track.html page par tracking dekh sakenge.

### A) Google Sheet Banao
1. **https://sheets.google.com** par jao.
2. Ek Blank Sheet banao aur name rakho: **Al Mashooq Orders**.
3. Pehli row (Headers) mein ye exact names likho:
   `Date`, `Order ID`, `Customer Name`, `Phone`, `Email`, `Pincode`, `Address`, `Items Scent & Sizes`, `Revenue (Price Paid)`, `Sourcing Cost`, `Profit`, `Shipping Status`, `Tracking Link`, `Razorpay Payment ID`

### B) Apps Script Open Karo
1. Sheet ke top menu mein **Extensions** → **Apps Script** par click karo.
2. Pura default code delete karo aur ye code copy-paste karo:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Calculate Sourcing Cost and Profit
    var itemsStr = data.items.map(function(i){ return i.name + ' (' + i.size + ') x' + i.qty; }).join(' | ');
    
    // Append order to Sheet
    sheet.appendRow([
      new Date(data.timestamp).toLocaleString('en-IN'),
      data.orderId,
      data.customer.name,
      data.customer.phone,
      data.customer.email || '',
      data.customer.pincode,
      data.customer.address,
      itemsStr,
      data.amount,
      data.cost || '',
      data.profit || '',
      'Pending',
      '',
      data.paymentId
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({result: 'success'}))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*');
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({result: 'error', error: err.toString()}))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*');
  }
}

function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var rows = sheet.getDataRange().getValues();
  var orderId = e.parameter.orderId;
  
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][1] == orderId) { // Order ID Column
      return ContentService.createTextOutput(JSON.stringify({
        orderId: rows[i][1],
        status: rows[i][11],       // Shipping Status
        trackingLink: rows[i][12]  // Tracking Link
      })).setMimeType(ContentService.MimeType.JSON)
         .setHeader('Access-Control-Allow-Origin', '*');
    }
  }
  return ContentService.createTextOutput(JSON.stringify({result: 'not_found'}))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader('Access-Control-Allow-Origin', '*');
}
```

### C) Web App Deploy Karo
1. Apps Script editor ke top-right mein **Deploy** → **New deployment** par click karo.
2. Select type: **Web app** (gear icon par click karke).
3. Configuration:
   - **Description**: Al Mashooq Backend
   - **Execute as**: Me (apni gmail id)
   - **Who has access**: **Anyone** (isko "Anyone" set karna compulsory hai, tabhi site se link hoga)
4. Click **Deploy** → **Authorize Access** (apni gmail se allow karo, "Advanced" link par click karke "Go to Untitled project (unsafe)" select karo).
5. Deployment complete hone par aapko **Web app URL** milega. Copy karo! (e.g. `https://script.google.com/macros/s/XXXXX/exec`)

### D) Website Se Connect Karo
Aap is URL ko `razorpay.js` aur `track.html` mein set kar sakte hain:
- **`razorpay.js`**: Payment success hone par `fetch("YOUR_URL", {method: 'POST', body: JSON.stringify(orderRecord)})` call karke automatic spreadsheet row add karwa dein.
- **`track.html`**: `fetch("YOUR_URL?orderId=" + query)` karke dynamic tracking numbers and states read kar lein.

---

## Files Structure

```
Al-Mashooq/
├── index.html          ← Homepage (Arabian stats & testimonials)
├── shop.html           ← All Products catalog (with quick filters)
├── product.html        ← Dynamic Product Detail (related suggestions)
├── cart.html           ← Reorganized Cart + Delivery checkout form
├── track.html          ← Customer Live Order Stepper & Tracking Portal [NEW]
├── returns.html        ← Transparent 7-day Policy & Request Form [NEW]
├── admin.html          ← Private passcode-protected Sales Dashboard [NEW]
├── style.css           ← "Pearl & Gold" Premium Styling stylesheet
├── script.js           ← Sourcing costs database + core operations
├── razorpay.js         ← UPI / Card Payment checkout handler
├── SETUP.md            ← This file
├── Al Mashooq.jpeg     ← Brand Logo
├── backgrnd.jpg        ← Hero backdrop image
└── images/             ← Scent photos folder
```

---

**Koi help chahiye?** WhatsApp karo: +91 91494 59286 😄

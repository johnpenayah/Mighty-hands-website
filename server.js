// server.js
const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ Serve static HTML files
app.use(express.static(__dirname));

// ✅ POST route for customer login form
app.post('/submit-login', async (req, res) => {
  const { name, email, phone, product, message } = req.body;

  // ✉️ Email setup
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'mightyhandsorder@gmail.com',       // replace with your Gmail
      pass: 'cjfohrjkmhabjyxp'           // replace with app password
    }
  });

  const mailOptions = {
    from: email,
    to: 'mightyhandsorder@gmail.com', // same as above
    subject: `New Customer Inquiry from ${name}`,
    text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Product: ${product}
Message: ${message}
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send("<h3 style='color:green;text-align:center;'>✅ Details sent successfully!</h3>");
  } catch (error) {
    console.error("❌ Error sending email:", error);
    res.status(500).send("<h3 style='color:red;text-align:center;'>Error sending email</h3>");
  }
});

// ✅ Start the server
app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});



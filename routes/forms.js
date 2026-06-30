const express = require("express");

const router = express.Router();

const transporter =
  require("../config/mailer");

 const upload = require("../middleware/upload");

 router.post(
  "/vehicle-partner",
  upload.array("photos", 4),
  async (req, res) => {

    // fields
    const {
      fullName,
      phone,
      email,
      make,
      model,
      type,
      registration,
    } = req.body;

    const attachments = (req.files || []).map(file => ({
  filename: file.originalname,
  path: file.path,
}));

    // Admin Email
    await transporter.sendMail({
      from: `"Ad On The Road" <${process.env.EMAIL_USER}>`,
      to: process.env.PARTNER_EMAIL,
      replyTo: email,
      subject: `Vehicle Partner Application - ${fullName}`,
      html: `
<!DOCTYPE html>
<html>

<body style="
margin:0;
padding:0;
background:#f4f6f9;
font-family:Arial,sans-serif;
">

<table width="100%" cellpadding="0" cellspacing="0">

<tr>
<td align="center">

<table
width="650"
style="
background:#ffffff;
margin:40px auto;
border-radius:20px;
overflow:hidden;
box-shadow:0 15px 40px rgba(0,0,0,.08);
">

<!-- Header -->

<tr>

<td
style="
background:#ff6a00;
padding:40px;
text-align:center;
">

<h1
style="
margin:0;
color:#fff;
font-size:30px;
">
Vehicle Partner Application
</h1>

<p
style="
margin-top:10px;
color:#fff;
font-size:15px;
">
New Vehicle Partner Request Received
</p>

</td>

</tr>

<!-- Body -->

<tr>

<td style="padding:40px;">

<h2
style="
margin-top:0;
color:#111;
">
Applicant Details
</h2>

<table
width="100%"
cellpadding="14"
style="
border-collapse:collapse;
background:#fafafa;
border-radius:12px;
overflow:hidden;
">

<tr>
<td width="180"><strong>Full Name</strong></td>
<td>${fullName}</td>
</tr>

<tr>
<td><strong>Email</strong></td>
<td>${email}</td>
</tr>

<tr>
<td><strong>Phone</strong></td>
<td>${phone}</td>
</tr>

<tr>
<td><strong>Vehicle Make</strong></td>
<td>${make}</td>
</tr>

<tr>
<td><strong>Vehicle Model</strong></td>
<td>${model}</td>
</tr>

<tr>
<td><strong>Vehicle Type</strong></td>
<td>${type}</td>
</tr>

<tr>
<td><strong>Registration No</strong></td>
<td>${registration}</td>
</tr>

</table>

<div
style="
margin-top:35px;
padding:20px;
background:#fff7f1;
border-left:5px solid #ff6a00;
border-radius:10px;
">

<strong>
📸 Vehicle Photos
</strong>

<p
style="
margin:8px 0 0;
color:#555;
">
The uploaded vehicle photos are attached with this email.
</p>

</div>

<div
style="
margin-top:40px;
text-align:center;
">

<a
href="tel:${phone}"
style="
display:inline-block;
padding:15px 28px;
background:#ff6a00;
color:#fff;
text-decoration:none;
border-radius:50px;
font-weight:bold;
margin-right:10px;
">

📞 Call Applicant

</a>

<a
href="mailto:${email}"
style="
display:inline-block;
padding:15px 28px;
background:#111;
color:#fff;
text-decoration:none;
border-radius:50px;
font-weight:bold;
">

✉ Reply Email

</a>

</div>

</td>

</tr>

<!-- Footer -->

<tr>

<td
style="
background:#f8f8f8;
padding:30px;
text-align:center;
">

<p
style="
margin:0;
font-size:15px;
font-weight:bold;
color:#111;
">

Ad On The Road Australia

</p>

<p
style="
margin-top:10px;
font-size:13px;
color:#777;
">

Vehicle Partner Application submitted from
www.adontheroad.com.au

</p>

<p
style="
margin-top:12px;
font-size:12px;
color:#999;
">

© ${new Date().getFullYear()} Ad On The Road.
All Rights Reserved.

</p>

</td>

</tr>

</table>

</td>
</tr>

</table>

</body>
</html>
`,
      attachments,
    });

    // Confirmation Email
    await transporter.sendMail({
     from: `"Ad On The Road" <${process.env.EMAIL_USER}>`,

  to: email,

  subject: "Vehicle Partner Application Received",
html: `
<h2>Hello ${fullName},</h2>

<p>

Thank you for applying to become an
<strong>Ad On The Road Vehicle Partner.</strong>

</p>

<p>

We've successfully received your application
along with your vehicle photos.

Our team will review your submission and
contact you shortly.

</p>

<p>

<b>Vehicle:</b> ${make} ${model}<br>
<b>Type:</b> ${type}

</p>

<br>

<a
href="https://adontheroad.com.au"
style="
background:#ff6a00;
padding:14px 28px;
color:white;
text-decoration:none;
border-radius:40px;
font-weight:bold;
">

Visit Our Website

</a>

<br><br>

Regards,<br>

<b>Ad On The Road Team</b>
`

    });

    res.json({
      success: true,
    });

  }
);

router.post(
  "/career",
  upload.single("resume"),
  async (req, res) => {

    try {

      const {
        fullName,
        email,
        phone,
        city,
        position,
        message,
      } = req.body;

      await transporter.sendMail({

        from: process.env.EMAIL_USER,

        to: process.env.CAREER_EMAIL,

        replyTo: email,

        subject: `New Career Application - ${fullName}`,

        html: `
<!DOCTYPE html>

<html>

<body style="margin:0;background:#f4f6f9;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0">

<tr>

<td align="center">

<table
width="650"
style="
background:#fff;
margin:40px auto;
border-radius:18px;
overflow:hidden;
box-shadow:0 10px 30px rgba(0,0,0,.08);
">

<tr>

<td
style="
background:#ff6a00;
padding:35px;
text-align:center;
color:#fff;
">

<h1 style="margin:0;">
Career Application
</h1>

<p>
New Candidate Applied
</p>

</td>

</tr>

<tr>

<td style="padding:35px;">

<table
width="100%"
cellpadding="12"
style="border-collapse:collapse;">

<tr>
<td><strong>Name</strong></td>
<td>${fullName}</td>
</tr>

<tr>
<td><strong>Email</strong></td>
<td>${email}</td>
</tr>

<tr>
<td><strong>Phone</strong></td>
<td>${phone}</td>
</tr>

<tr>
<td><strong>City</strong></td>
<td>${city}</td>
</tr>

<tr>
<td><strong>Position</strong></td>
<td>${position}</td>
</tr>

<tr>
<td><strong>Message</strong></td>
<td>${message || "N/A"}</td>
</tr>

</table>

<div
style="
margin-top:35px;
text-align:center;
">

<a
href="tel:${phone}"
style="
background:#ff6a00;
color:#fff;
padding:14px 26px;
text-decoration:none;
border-radius:40px;
display:inline-block;
margin-right:10px;
font-weight:bold;
">

📞 Call Candidate

</a>

<a
href="mailto:${email}"
style="
background:#111;
color:#fff;
padding:14px 26px;
text-decoration:none;
border-radius:40px;
display:inline-block;
font-weight:bold;
">

✉ Reply Email

</a>

</div>

</td>

</tr>

</table>

</td>

</tr>

</table>

</body>

</html>
`,

        attachments: req.file
          ? [
              {
                filename: req.file.originalname,
                path: req.file.path,
              },
            ]
          : [],

      });

      await transporter.sendMail({

  from: `"Ad On The Road" <${process.env.EMAIL_USER}>`,

  to: email,

  subject: "Application Received | Ad On The Road",

  html: `
<!DOCTYPE html>

<html>

<body style="
margin:0;
padding:0;
background:#f4f6f9;
font-family:Arial,sans-serif;
">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="padding:40px 0;"
>

<tr>

<td align="center">

<table
width="650"
style="
background:#fff;
border-radius:18px;
overflow:hidden;
box-shadow:0 10px 30px rgba(0,0,0,.08);
">

<!-- Header -->

<tr>

<td
style="
background:#ff6a00;
padding:40px;
text-align:center;
">

<img
src="https://adontheroad.com.au/logo.png"
width="180"
alt="Ad On The Road"
/>

</td>

</tr>

<!-- Content -->

<tr>

<td style="padding:40px;">

<h2 style="margin-top:0;color:#111;">
Hi ${fullName},
</h2>

<p style="line-height:1.8;color:#555;">

Thank you for applying to join
<strong>Ad On The Road</strong>.

We've successfully received your
application and resume.

Our recruitment team will carefully
review your profile.

If your experience matches our
requirements, we'll contact you shortly.

</p>

<table
width="100%"
style="
margin:30px 0;
background:#fafafa;
border-radius:12px;
padding:20px;
">

<tr>

<td>

<strong>Application Summary</strong>

<br><br>

<b>Position:</b> ${position}<br>

<b>City:</b> ${city}<br>

<b>Email:</b> ${email}

</td>

</tr>

</table>

<div
style="
text-align:center;
margin-top:35px;
">

<a
href="https://adontheroad.com.au"
style="
display:inline-block;
padding:15px 30px;
background:#ff6a00;
color:#fff;
text-decoration:none;
border-radius:40px;
font-weight:bold;
">

Visit Our Website

</a>

</div>

<p
style="
margin-top:40px;
line-height:1.8;
color:#555;
">

Kind Regards,

<br><br>

<strong>Ad On The Road Recruitment Team</strong>

</p>

</td>

</tr>

<!-- Footer -->

<tr>

<td
style="
background:#f8f8f8;
padding:25px;
text-align:center;
">

<p
style="
margin:0;
font-size:13px;
color:#777;
">

© ${new Date().getFullYear()}
Ad On The Road Australia

</p>

</td>

</tr>

</table>

</td>

</tr>

</table>

</body>

</html>
`

});
      res.json({
        success: true,
        message: "Application Submitted",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
      });

    }

  }
);


router.post(
  "/contact",
  async (req, res) => {

    try {

      const {
        name,
        email,
        phone,
        service,
        message,
      } = req.body;

      await transporter.sendMail({

        from:
          process.env.EMAIL_USER,

        to:
          process.env.ADMIN_EMAIL,

        subject:
          "New Contact Inquiry",

        html: `
<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8" />
</head>

<body style="
margin:0;
padding:0;
background:#f5f7fa;
font-family:Arial,sans-serif;
">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="padding:40px 20px;"
>

<tr>
<td align="center">

<table
width="700"
cellpadding="0"
cellspacing="0"
style="
background:#ffffff;
border-radius:20px;
overflow:hidden;
box-shadow:0 10px 40px rgba(0,0,0,.08);
"
>

<!-- Header -->

<tr>
<td
style="
background:#ff6a00;
padding:35px;
text-align:center;
"
>

<h1
style="
margin:0;
color:#ffffff;
font-size:32px;
"
>
New Contact Inquiry
</h1>

<p
style="
margin-top:10px;
color:#ffffff;
font-size:15px;
"
>
Ad On The Road Lead Notification
</p>

</td>
</tr>

<!-- Content -->

<tr>
<td style="padding:40px;">

<h2
style="
margin-top:0;
color:#111;
"
>
New Lead Received 🚀
</h2>

<p
style="
color:#666;
line-height:1.8;
"
>
A new enquiry has been submitted through
your website.
</p>

<!-- Lead Card -->

<table
width="100%"
style="
margin-top:30px;
border-collapse:collapse;
"
>

<tr>
<td
style="
padding:15px;
background:#f8f8f8;
border-bottom:1px solid #eee;
"
>
<strong>Name</strong>
</td>

<td
style="
padding:15px;
background:#f8f8f8;
border-bottom:1px solid #eee;
"
>
${name}
</td>
</tr>

<tr>
<td
style="
padding:15px;
border-bottom:1px solid #eee;
"
>
<strong>Email</strong>
</td>

<td
style="
padding:15px;
border-bottom:1px solid #eee;
"
>
${email}
</td>
</tr>

<tr>
<td
style="
padding:15px;
background:#f8f8f8;
border-bottom:1px solid #eee;
"
>
<strong>Phone</strong>
</td>

<td
style="
padding:15px;
background:#f8f8f8;
border-bottom:1px solid #eee;
"
>
${phone}
</td>
</tr>

<tr>
<td
style="
padding:15px;
border-bottom:1px solid #eee;
"
>
<strong>Service</strong>
</td>

<td
style="
padding:15px;
border-bottom:1px solid #eee;
"
>
${service}
</td>
</tr>


<tr>
<td
style="
padding:15px;
vertical-align:top;
"
>
<strong>Message</strong>
</td>

<td
style="
padding:15px;
"
>
${message}
</td>
</tr>

</table>

<!-- CTA Buttons -->

<table
width="100%"
style="margin-top:35px;"
>

<tr>

<td align="center">

<a
href="tel:${phone}"
style="
display:inline-block;
background:#ff6a00;
color:white;
text-decoration:none;
padding:14px 30px;
border-radius:999px;
font-weight:600;
margin-right:10px;
"
>
📞 Call Now
</a>

<a
href="mailto:${email}"
style="
display:inline-block;
background:#111;
color:white;
text-decoration:none;
padding:14px 30px;
border-radius:999px;
font-weight:600;
"
>
✉ Send Email
</a>

</td>

</tr>

</table>

</td>
</tr>

<!-- Footer -->

<tr>
<td
style="
padding:30px;
text-align:center;
background:#fafafa;
border-top:1px solid #eee;
"
>

<p
style="
margin:0;
font-size:13px;
color:#777;
"
>
Ad On The Road Australia
</p>

<p
style="
margin-top:8px;
font-size:12px;
color:#999;
"
>
This email was automatically generated
from your website contact form.
</p>

</td>
</tr>

</table>

</td>
</tr>

</table>

</body>
</html>
`,
      });

      

      res.status(200).json({
        success: true,
        message:
          "Email Sent Successfully",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Something went wrong",
      });

    }

  }
);

router.post(
  "/quote",
  async (req, res) => {

    try {

      const {
  name,
  business,
  email,
  phone,
  city,
  service,
  message,
} = req.body;

      await transporter.sendMail({

        from:
          process.env.EMAIL_USER,

        to:
          process.env.ADMIN_EMAIL,

        subject:
          `New Quote Request - ${city}`,

        html: `
<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8" />
</head>

<body style="
margin:0;
padding:0;
background:#f5f7fb;
font-family:Arial,sans-serif;
">

<table width="100%" cellpadding="0" cellspacing="0">

<tr>
<td align="center">

<table
width="650"
cellpadding="0"
cellspacing="0"
style="
background:#ffffff;
border-radius:20px;
overflow:hidden;
margin:40px auto;
box-shadow:0 10px 30px rgba(0,0,0,.08);
"
>

<!-- Header -->

<tr>

<td
style="
background:#ff6a00;
padding:40px;
text-align:center;
"
>

<h1
style="
margin:0;
color:#fff;
font-size:32px;
"
>
Ad On The Road
</h1>

<p
style="
margin-top:10px;
color:#fff;
font-size:15px;
"
>
New Quote Request Received
</p>

</td>

</tr>

<!-- Content -->

<tr>

<td style="padding:40px;">

<h2
style="
margin-top:0;
color:#111;
"
>
Lead Details
</h2>

<table
width="100%"
cellpadding="12"
style="
border-collapse:collapse;
background:#fafafa;
border-radius:12px;
overflow:hidden;
"
>

<tr>
<td><strong>Name</strong></td>
<td>${name}</td>
</tr>

<tr>
<td><strong>Email</strong></td>
<td>${email}</td>
</tr>

<tr>
<td><strong>Phone</strong></td>
<td>${phone}</td>
</tr>

<tr>
<td><strong>Service</strong></td>
<td>${service}</td>
</tr>

<tr>
<td><strong>City</strong></td>
<td>${city}</td>
</tr>

<tr>
<td><strong>Message</strong></td>
<td>${message || "N/A"}</td>
</tr>

</table>

<!-- CTA Buttons -->

<div
style="
margin-top:35px;
text-align:center;
"
>

<a
href="tel:${phone}"
style="
display:inline-block;
padding:14px 28px;
background:#ff6a00;
color:#fff;
text-decoration:none;
border-radius:50px;
font-weight:700;
margin-right:10px;
"
>
📞 Call Now
</a>

<a
href="mailto:${email}"
style="
display:inline-block;
padding:14px 28px;
background:#111;
color:#fff;
text-decoration:none;
border-radius:50px;
font-weight:700;
"
>
✉ Reply Email
</a>

</div>

</td>

</tr>

<!-- Footer -->

<tr>

<td
style="
background:#f8f8f8;
padding:25px;
text-align:center;
"
>

<p
style="
margin:0;
font-size:14px;
color:#666;
"
>
Ad On The Road Australia
</p>

<p
style="
margin-top:8px;
font-size:13px;
color:#999;
"
>
This enquiry was submitted through the website quote form.
</p>

</td>

</tr>

</table>

</td>
</tr>

</table>

</body>
</html>
`,
      });

      res.status(200).json({
        success: true,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
      });

    }

  }
);

module.exports = router;
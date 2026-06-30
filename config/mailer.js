const nodemailer = require("nodemailer");

const transporter =
  nodemailer.createTransport({

    host: "smtp.hostinger.com",

    port: 465,

    secure: true,

    auth: {

      user:
        process.env.EMAIL_USER,

      pass:
        process.env.EMAIL_PASS,

    },

  });

  transporter.verify((err, success) => {

  if(err){
    console.log(err);
  }else{
    console.log("SMTP Connected");
  }

});
module.exports = transporter;
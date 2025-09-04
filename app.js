const express = require("express");
const dotenv = require("dotenv");
const nodemailer = require("nodemailer");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
dotenv.config();

app.use(cors());
app.use(bodyParser.json());

app.post("/sendmail", async (req, res) => {
  const { title, description, emails } = req.body;

  if (!title || !description || !emails) {
    return res.status(400).json({ message: "All fields are requited!" });
  }

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.USEREMAILID,
        pass: process.env.PASSWORDID,
      },
    });

    //Mail setup
    const mailOptions = {
      from: process.env.USEREMAILID,
      to: emails,
      subject: title,
      text: description,
      html:`<p>${description}</p>`
    };
    await transporter.sendMail(mailOptions);
    res
      .status(200)
      .json({ success: true, message: "Emais has sent successfull!" });
  } catch (error) {
    res.status(404).json({ message: "Failed to post emails!" });
  }
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});

const Contact = require("../models/contact");//yae models me connect karta hai contact file ko

const submitContactForm = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;//yahe se request body hai

    // Create a new entry using the data from the frontend
    const newContact = new Contact({
      name,
      email,
      subject,
      message
    });

    // Save to MongoDB--save() ak direct function hai
    await newContact.save();

    res.status(201).json({ success: true, message: "Message sent successfully!" });//201 ke bare me yad rakhna 
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error. Please try again." });//500 ke bare me yad rakhna 
  }
};

module.exports = { submitContactForm };//at last main subject ko export kar de na
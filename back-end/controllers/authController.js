const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const queries = require("../models/queries");

exports.register = (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 8);

  queries.createUser(name, email, hashedPassword, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User Registered" });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  queries.findUserByEmail(email, (err, result) => {
    if (err || result.length === 0)
      return res.status(404).json({ message: "User not found" });

    const user = result[0];
    const valid = bcrypt.compareSync(password, user.password);

    if (!valid)
      return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user.id }, "secretkey", {
      expiresIn: "1h"
    });

    res.json({ token ,fullname:user.fullname });
  });
};

const user = require("./../models/user.model");
const jwt = require("jsonwebtoken");
const prisma = require("./../middleware/postgresDB");
require("dotenv").config();
const Joi = require("joi");
const userSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  age: Joi.number().integer().min(18).optional() 
});
const postSchema=Joi.object({
  title: Joi.string().min(3).max(50).required(),
  content: Joi.string().allow("").optional(),
  authorId: Joi.number().integer().required()
})
exports.saveUser = async (req, res) => {
  try {
     console.log("Incoming user data:", req.body);
   const { error, value } = userSchema.validate(req.body);
   if(error){
    console.log("#######______joi_____#########");
    console.log(error);
    console.log("#######______joi_____#########");

        res.status(404).json({message: "Validation failed",
        details: error.details[0].message})
   }
      const saved_user = await prisma.user.create({data: value});
                res.status(201).json({
                  message: "User saved successfully",
                  user: saved_user
                });
    console.log(saved_user);
  
  } catch (error) {
    console.error("Error saving user:", error);
    res.status(500).json({
      message: "Failed to save user",
      error: error.message
    });
   
  }
};
exports.getAllUsers = async (req, res) => {
try {
    const users = await prisma.user.findMany({
      include: { post: true },
    });
    const posts = await prisma.post.findMany();
    // console.log(users);
    res.status(200).json(users)
  } catch (error) {
    console.error(error.message);
  }
};

exports.loginUser = async (req, res) => {
  console.log("#######Login#########");
  console.log(req.body);
  console.log("#######Login#########");
  console.log("#######credential#########");
  console.log(req.body.email);
  console.log(req.body.password);

  const logged_in_user = await user.findOne({ email: req.body.email });
  try {
    if (logged_in_user.password === req.body.password) {
      const payload = {
        email: logged_in_user.email,
        role: logged_in_user.role,
      };
      const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      res.json({ token: token });
    } else {
      res.status(500).json("Error while logging in");
    }
  } catch (error) {
    console.log();

    res.status(500).json(error.message);
  }
};

exports.getUserByEmail = async (req, res) => {
  const id = req.params.email;
  const query = "SELECT * FROM users WHERE email=$1";
  con.client.query(query, [id], (err, result) => {
    if (err) {
      console.log(err);
    } else {
      // console.log(result.rows);
      if (result.rows.length != 0) {
        // console.log("result");
        // console.log(result);
        res.status(200).json(result.rows);
      } else
        res
          .status(400)
          .json({ message: "there is no user specified with this email" });
    }
  });
};
exports.updateByID = async (req, res) => {
  const id = req.params.email;
  const name = req.body.name;
  const email = req.body.email;
  const password = req.body.password;
  const query = `UPDATE users SET name = $1,email=$2,password=$3 WHERE email=$4 RETURNING *`;
  con.client.query(query, [name, email, password, id], (err, result) => {
    if (err) {
      console.log("@@@Error@@@");
      console.log("###################");
      console.log(err);
      console.log("###################");
      res.status(500).json("error occured", err.code);
    } else {
      if (result) {
        console.log("result");
        console.log(result);
        res.status(200).json(result.rows);
      } else
        res
          .status(400)
          .json({ message: "there is no user specified with this email" });
    }
  });
};
exports.deleteByID = async (req, res) => {
  const email = req.params.email;
  const query = `DELETE FROM users WHERE email=$1 `;
  con.client.query(query, [email], (err, result) => {
    if (err) {
      console.log("@@@Error@@@");
      console.log(err);
      console.log("###################");
      res.status(500).json("error occured", err.code);
    } else {
      if (result) {
        console.log("*****************result");
        console.log(result.rowCount);
        res.status(200).json(result);
      } else
        res
          .status(400)
          .json({ message: "there is no user specified with this email" });
    }
  });
};

// async function getUserPosts() {
//   try {
//     const users = await prisma.post.findFirst();
//     console.log(users);
//   } catch (error) {
//     console.error(error.message);
//   }
// }
// async function saveUser() {
//   try {
//     const new_user = await prismaNew.user.create({
//       data: {
//         name: "eli",
//         email: "eli@gmail.com",
//         password: "2121",
//         age: 22,
//       },
//     });
//     const post = await prismaNew.post.create({
//       data: {
//         title: "The Unshakable",
//         content: "once there was a guy who is ......",
//         authorId: new_user.id,
//       },
//     });
//     console.log("##########new user################");
//     console.log(new_user);
//     console.log("##########new user################");
//     // console.log("********************************");
//     console.log("##########new post################");
//     console.log(post);
//     console.log("##########new post################");
//   } catch (error) {
//     console.log("##########Error################");
//     console.error(error.message);
//     console.error(error);
//   }
// }

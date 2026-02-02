const User  = require("../models/userSchema");
const bcrypt = require("bcrypt");
const {generateJwt} = require("../utils/generateJwt");

async function createUser(req, res){
  const { name, email, password } = req.body;

  try {
    if (!name) {
      return res.status(401).send({
        message: "Name is a required field.",
        success: false,
      });
    }

    if (!email) {
      return res.status(401).send({
        message: "Email is a required field.",
        success: false,
      });
    }

    if (!password) {
      return res.status(401).send({
        message: "Password is a required field.",
        success: false,
      });
    }

    const check = await User.findOne({ email }); 
    if (check) {
      return res.status(401).send({
        message: "User already exists with this email",
        success: false,
      });
    }

    const hashedPass = await  bcrypt.hash(password,10);
    const newUser = (await User.create({ name, email, password: hashedPass }));

    const token = await generateJwt({
      email : newUser.email,
      id : newUser._id
    })

    res.status(200).send({
      message: "User created successfully",
      success: true,
      user : {
        name : newUser.name,
        email : newUser.email,
      },
      token
    });
  } catch (error) {
    res.status(500).send({
      message: "Some error occurred",
      success: false,
      error: error.message,
    });
  }
}

async function login(req, res){
  const {email, password } = req.body;

  try {
    if (!email) {
      return res.status(401).send({
        message: "Email is a required field.",
        success: false,
      });
    }

    if (!password) {
      return res.status(401).send({
        message: "Password is a required field.",
        success: false,
      });
    }

    const check = await User.findOne({ email }); 
    if (!check) {
      return res.status(401).send({
        message: "User does not exist",
        success: false,
      });
    }

    const checkPass = await bcrypt.compare(password,check.password);

    if(!(checkPass)){
      return res.status(401).send({
        message: "Incorrect password",
        success: false,
      });
    }

    const token = await generateJwt({
      email : check.email,
      id : check._id
    })

    res.status(200).send({
      message: "login successfull",
      success: true,
      user : check,
      token
    });
  } catch (error) {
    res.status(500).send({
      message: "Some error occurred",
      success: false,
      error: error.message,
    });
  }
}

async function getAllUsers(req,res){
    try {
        const users = await User.find({});
        res.status(200).send({
            message : "Users fetched successfully",
            success :true,
            users
        })
    } catch(error){
        res.status(401).send({
            message : "some error occured",
            success : false,
            error
        })
    }
}

async function getUserById(req,res) {
    try{
        const id = req.params.id;
        const User = await User.findById(id);

        if(!User){
            res.status(400).send({
                message : "User not found",
                success : false,
            })
        }

        res.status(200).send({
            message : "User found successfully",
            success : true,
            User
        })

    }catch(error){
        res.status(401).send({
            message : "some error occured",
            success : false,
            error
        })
    }
}

async function updateUser(req,res) {
    try{
        const id = req.params.id;
        const updUser = await User.findByIdAndUpdate({id},req.body, {new:true});

        if(!updUser){
            res.status(400).send({
                message : "User not found",
                success : false,
            })
        }

        res.status(200).send({
            message : "User updated successfully",
            success : true,
            updUser
        })
    }catch(error){
        res.status(401).send({
            message : "some error occured",
            success : false,
            error
        })
    }
}

async function deleteUser(req,res)  {
    try{
        const id = req.params.id;
        const dltUser = await User.findByIdAndDelete(id);

        if(!dltUser){
            res.status(400).send({
                message : "User not found",
                success : false,
            })
        }

        res.status(200).send({
            message : "User deleted successfully",
            success : true,
            dltUser
        })
        
    }catch(error){
        res.status(401).send({
            message : "some error occured",
            success : false,
            error
        })
    }
}

module.exports = {createUser,getAllUsers,getUserById,updateUser,deleteUser,login}
import {errorHandlers} from '../utils/errorHandler.js'
import User from '../models/userModel.js'

export const userRoute = (req, res) => {
  res.send({ message: "success" });
};

export const updateUser = async (req,res,next) => {
  try {
    if(req.user.id !== req.params.id) return next(errorHandlers(401,'unauthorized'))

    const updatedUser = await  User.findOneAndUpdate({_id:req.params.id},{$set:{
      username:req.body.username,
      email:req.body.email,
      password : req.body.password,
      avatar:req.body.avatar

    }},{new: true})

    const {password,...rest} = updatedUser

    res.status(200).json(rest)

    console.log(updatedUser)
  } catch(err) {
    next(err)
  }
}

export const deleteUser = async (req,res,next) => {
  try {

  if(req.user.id !== req.params.id) return next(errorHandlers(401,'User cannot be deleted'))

  const result = await User.findByIdAndDelete({_id:req.params.id})

  console.log(result)
  res.clearCookie('access_token')
  res.status(200).json({message:'User deleted successfully!'})
  } catch(error) {
    next(error)
  }
}
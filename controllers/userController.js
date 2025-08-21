import userService from "../services/userService.js"
import * as z from "zod"

const UserDTO = z.object({
  name: z.string(),
  age: z.int().min(1),
  phone: z.optional(z.string().length(10))
})

const userController = {
  getAllUsers: async (req, res) => {
    try{
      const users = await userService.getAllUsers()
      res.status(200).json(users)
    } catch(err) {
      res.status(500).json(err)
    }
  },
  getUserById: async (req, res) => {
    try {
      const id = req.params.id
      if(id.length!=24){
        res.status(400).json("User Id not valid")
      }
      const user = await userService.getUserById(id)
      if(!user){
        res.status(404).json({
          message: "User not found"
        })
      }
      res.status(200).json(user)
    } catch(err) {
      res.status(500).json(err)
    }
    
  },
  create: async (req, res) => {
    try{
      const { name, age, phone } = req.body
      UserDTO.parse(req.body)
      const user = await userService.create(name, age, phone)
      res.status(201).json(user)
    } catch(err){
      res.status(500).json(err)
    }
    
  }
}

export default userController
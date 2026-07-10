import { db } from "../db.js"
import * as usersServices from "../services/usersServices.js" 

export function getUsers (req, res){
    res.json(db)
}

export function getUserById(req, res){

    const id = parseInt(req.params.id)

    const user = db.find( u => u.id === id)
    
    if (!user){
        return res.status(404).json({
            error : 'inexisting user'
        })
    }

    res.json(user);
    
}

export function createUser(req, res) {
    try {
        const data = req.body ;
    
        const newUser = usersServices.createNewUser(data)
    
        res.status(201).json({
            message: "new User created",
            id: newUser.id,
            username: newUser.username
        })
        
    } catch (err) {
        console.log(err)
    }
}

export function modifyUser(req, res){
    const id = parseInt(req.params.id)

    const userToModify = db.find( u => u.id === id);

    if(!userToModify){
        return res.status(404).json({
            Error: "User not found"
        })
    }

    const newUserValues = req.body;

    if (!newUserValues.username){
        return res.status(400).json({
            Error: "new values missing"
        })
    }

    userToModify.username = newUserValues.username

    res.status(200).json({
        message: "Succes",
        userToModify
    })
}

export function deleteUserById(req,res){
    try {
        const id = Number(req.params.id)
        
        const deleted = deleteUser(id)
    
        res.status(200).jon(deleted)    
    } catch (error) {
        console.log(error)
    }
}


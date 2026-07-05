import { db } from "../db.js"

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
    const newUser = req.body ;

    if(!newUser.username){
        return res.status(401).json({
            erreur : "Missing Username "
        })
    }

    const user = db.some( u => u.username === newUser.username)

    if(user){
        return res.status(401).json({
            erreur: "Username already used... Try an other one"
        })
    }

    const prevId = db[db.length-1].id

    newUser.id = prevId + 1 ;

    db.push(newUser)

    res.status(201).json({
        message: "new User created",
        id: newUser.id,
        username: newUser.username
    })
}

export function modifyUser(req, res){
    const id = parseInt(req.params.id)

    const userToModify = db.find( u => u.id === id);

    if(!userToModify){
        res.status(401).json({
            Error: "User not found"
        })
    }

    const index = db.findIndex( u => u.id === id);

    const newUserValues = req.body;

    if (!newUserValues.username){
        res.status(401).json({
            Error: "new values missing"
        })
    }

    db[index].username = newUserValues.username

    res.status(201).json({
        message: "Succes",
        userToModify
    })
}
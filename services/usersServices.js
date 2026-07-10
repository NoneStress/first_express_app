import { db } from "../db.js"

export function createNewUser(data){
    // Veriification de l'existance d'un body dans la requete
    if(!data){
        throw new Error("Missing data")
    }
    // Si data existe veririfier que dans data on a minimun le useername
    if((!data.username)){
        throw new Error("missing userneme")
    }

    // Vefier qu'il ny pas de doublons dans la base donne avec le meme user name 
    const doublons = db.some( u => u.username === data.username)
    
    if (doublons){
        throw new Error("try an other username")
    }
    
    
    // creation du nouvel ID pour le nouvelle utilisateur
    const prevUser = db[db.length-1];
    
    const newUserId = prevUser.id + 1;
    
    const user = {
        id: newUserId,
        username : data.username
    };
    
    // Ajout du nouvel utilisateur dans la base de donnee
    db.push(user)

    // Finalement retourner le nouvel utiilisateur
    return user
}

export function deleteUser(id){
    if(!id){
        throw new Error("the id is missing")
    }

    const userIndex = db.findIndex( u => u.id === id)

    if(userIndex === -1){
        throw new Error("User not found")
    }

    const delatedUser = db.splice(userIndex, 1)

    return delatedUser
}
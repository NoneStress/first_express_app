import { db } from "../db.js"

export function findall(){
    return db;
}

export function fidById(id){
    const user = db.find( u => u.id === id)
    return user;
}   

export function findbyUserName(username){
    const user = db.find( u => u.username === username)
    return user;
}

export function create(user){
    db.push(user);
}

export function update(id, data){   
    const index = db.findIndex(u => u.id === id);
    db.splice(index, 1, data)
}

export function deleteById(id){
    const index = db.findIndex(u => u.id === id);
    db.splice(index, 1)
}
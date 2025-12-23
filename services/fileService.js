import fs from "node:fs/promises"

export async function saveUsers(users){
    try{
    const data = JSON.stringify(users)
    await fs.writeFile("users.json", data)
    
    return true}

    catch (err){
        console.log("Data entry failed!")
        return false
    }
}


export async function readUsers(){
    try{
    const json = await fs.readFile("users.json", "utf-8")
    const data = JSON.parse(json)
    return data}

    catch (err){
        console.log("Reading from file failed!");
    }
}
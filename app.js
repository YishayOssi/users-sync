import { fetchUsers } from "./services/api.js";
import { saveUsers, readUsers } from "./services/fileService.js";
import { question } from "readline-sync"


const data = await fetchUsers()


if(data){
    const save = await saveUsers(data)
    const read = await readUsers()
    for(let i = 0; i < read.length; i++){
        console.log(read[i].id)}
        
    
    }

else{console.log("bad")
}
    



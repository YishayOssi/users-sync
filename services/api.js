export async function fetchUsers() {
  try {
    const url = "https://jsonplaceholder.typicode.com/users";
    const response = await fetch(url);
    const data = await response.json();
    
    return data;
  } catch (err) {
    console.log("Fetch users failed:", err);
  }
}



 
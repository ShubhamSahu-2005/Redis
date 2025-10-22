import client  from "./client.js";

async function init () {
    await client.set("name:3","shubham");
    const result=  await client.get("name:3");
    console.log("Result-->",result);
    
}
init();
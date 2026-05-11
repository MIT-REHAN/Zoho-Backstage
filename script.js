function booking(){
  let userName = document.getElementById("username").value;
  let compName = document.getElementById("usercompany").value;
  let Email = document.getElementById("email").value;
   if(userName=="" || compName==""||Email =="" ){
    alert("Please fill all fields");
    return;
   }

   let div = document.createElement("div");
   div.className = "task";
   div.innerHTML = `
    <p><b>Name:</b> ${userName}</p>
    <p><b>Email:</b> ${compName}</p>
    <p><b>Phone:</b> ${Email}</p>

    <button onclick="this.parentElement.remove()">Delete</button>
  `;
  document.querySelector(".booking_head").appendChild(div);
  

}

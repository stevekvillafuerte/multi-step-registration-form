let fcon = document.querySelector("#first")
let scon = document.querySelector("#second")
let tcon = document.querySelector("#third")
let fbtn = document.querySelector("#fbtn")
let sbtn = document.querySelector("#sbtn")

let steps = document.querySelector(".step")

fbtn.addEventListener('click',(e)=>{
  e.preventDefault();
  fcon.classList.add('hide')
  scon.classList.remove('hide')

  document.querySelector("#ff").classList.add("h")
  document.querySelector("#ss").classList.remove("h")

  steps.textContent = `Step 2 of 3`
})


document.querySelectorAll(".checkbox-div").forEach(div => {
    div.addEventListener("click", () => {
      div.classList.toggle("active");
      const hiddenCheckbox = div.nextElementSibling; // the hidden input right after it
      hiddenCheckbox.checked = div.classList.contains("active");
    });
  });

sbtn.addEventListener('click',(e)=>{

  let topics = []
  document.querySelectorAll("input[name='topics']:checked").forEach((checkbox)=>{
    topics.push(checkbox.value)
  })
  
  let name = document.querySelector("#name").value
  let email = document.querySelector("#email").value
  

  e.preventDefault();
  scon.classList.add('hide')
  tcon.classList.remove('hide')

  document.querySelector("#names").innerHTML = `Name: ${name}`
  document.querySelector("#emails").innerHTML = `Email: <b>${email} </b>`

  for(let i = 0;i<topics.length;i++){
    let li = document.createElement("li")
    li.textContent = `${topics[i]}`
    document.querySelector("ul").appendChild(li)
  }

  document.querySelector("#ss").classList.add("h")
  document.querySelector("#tt").classList.remove("h")
  steps.textContent = `Step 3 of 3`
})




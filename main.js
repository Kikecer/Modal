function openModal(user){
    document.getElementById("container-modal").classList.toggle("modal");
    document.getElementById("modal").innerHTML = `<button onclick="closeModal()">X</button>
    <div>
    <p>${user.id}</p>
    <h3>${user.name}</h3>
    <p>${user.email}</p>
    <p>${user.age}</p>
    <p>${user.country}</p>
    </div>`;
}

function addUser(){
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const age = document.getElementById("age").value;
    const country = document.getElementById("country").value;

    const user = {
        name: name,
        email: email,
        age: age,
        country: country
    };
    console.log(user);
}

function closeModal(){
    document.getElementById("container-modal").classList.toggle("modal");
}


document.getElementById("send").addEventListener("click", addUser);

function getUsers(){
    const api = fetch("https://68c20743f9928dbf33ed3492.mockapi.io/CX8/fOOD")
    .then((response) => response.json())
    .then((data) => {
        console.log(data);

        data.forEach((user) => {
            const li = document.createElement("li");
            li.innerHTML = `<div>
            <h3>${user.name}</h3>
            <p>${user.email}</p>
            </div>`;
            li.addEventListener("click", () => {
                openModal(user);
            });
            document.getElementById("list").appendChild(li);
            li.style.cursor = "pointer";
            li.style.listStyle = "none";
            li.style.padding = "10px";
            li.style.margin = "10px 0";
            li.style.borderRadius = "10px";
            li.style.backgroundColor = "lightblue";
            li.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.1)";
            
        });
    });
}

getUsers();

//document.body.remove
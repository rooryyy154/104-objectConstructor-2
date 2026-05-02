let pet1 = {
    name: "Gaia",
    age: 2,
    gender: "Female",
    service: "Haircut",
    breed: "Common Shorthair"
};

let pet2 = {
    name: "Copita",
    age: 1,
    gender: "Female",
    service: "Nail Trimming",
    breed: "Common Shorthair"
};

let pet3 = {
    name: "Rufus",
    age: 13,
    gender: "Male",
    service: "Bath",
    breed: "Mutt"
};

function Pet(name, age, breed, gender, service) {
    this.name = name;
    this.age = age;
    this.breed = breed;
    this.gender = gender;
    this.service = service;
}

let pet4 = new Pet("Lisa", 9, "Boxer", "Female", "Bath");
let pet5 = new Pet("Chappie", 1, "Chihuahua", "Female", "Nail Trimming");
let pet6 = new Pet("Simba", 6, "Beagle", "Male", "Full Grooming");

let petsList = [pet1, pet2, pet3, pet4, pet5, pet6];

function displayPets() {
    let output = "";
    for (let i = 0; i < petsList.length; i++) {
        output += "<li>" + petsList[i].name + "</li>";
    }
    document.getElementById("petsNames").innerHTML = output;
}

function registerPet() {
    let name = document.getElementById("petName").value;
    let age = document.getElementById("petAge").value;
    let breed = document.getElementById("petBreed").value;
    let gender = document.getElementById("petGender").value;
    let service = document.getElementById("petService").value;
    let newPet = new Pet(name, age, breed, gender, service);
    petsList.push(newPet);
    displayPets();
    resetForm();
}

function resetForm() {
    document.getElementById("petName").value = "";
    document.getElementById("petAge").value = "";
    document.getElementById("petBreed").value = "";
    document.getElementById("petGender").value = "";
    document.getElementById("petService").value = "";
}
displayPets();
let address = "35 rue de la paix";
const city = "Paris";
const zip = "75000";
console.log(address);
console.log(city);
console.log(zip);

const name = "John";
document.getElementById("name").innerHTML = name;



/* const person = {
    name: "John",
    age: 30,
    city: "Paris"
};
console.log(person);

document.getElementById("person_name").innerHTML ='Prenom : ' + person.name + ' Age : ' + person.age + ' Ville : ' + person.city; */

document.getElementById("button").addEventListener("click", function() {
    const newAge = prompt("Entrez l'age?");
    if (newAge >=18) {
        type = "Majeur";
    } else if (newAge >= 12) {
        type = "Adolescent";
    } else if (newAge >= 3) {
        type = "Enfant";
    } else {
        type = "Bébé";
    }
    
   /*  else {
        type = "Mineur";
    } */
    const type_age = newAge >=18 ? "Majeur" : "Mineur"; 
    document.getElementById("type").innerHTML = 'Type : ' + type;
    document.getElementById("type_age").innerHTML = '(Moderne) Type : ' + type_age;
    document.getElementById("result").innerHTML = 'Age : ' + newAge;
});

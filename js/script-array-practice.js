//STEP 1
let movies = ["Inception", "Interstellar", "The Dark Knight", "Arrival", "Gladiator"];
console.log(movies[1]);   // Displays the second movie

//STEP 2
let movies2 = new Array(5);
movies2[0] = "Inception";
movies2[1] = "Interstellar";
movies2[2] = "The Dark Knight";
movies2[3] = "Arrival";
movies2[4] = "Gladiator";

console.log(movies2[0]);   // Displays the first movie

//STEP 3
let movies3 = new Array(5);
movies3[0] = "Inception";
movies3[1] = "Interstellar";
movies3[2] = "The Dark Knight";
movies3[3] = "Arrival";
movies3[4] = "Gladiator";

movies3.splice(2, 0, "The Matrix");  // Insert at index 2

console.log(movies3.length);   // Should now be 6

//STEP 4
let movies4 = ["Inception", "Interstellar", "The Dark Knight", "Arrival", "Gladiator"];

delete movies4[0];   // Removes the first movie but leaves an empty slot

console.log(movies4);   // Displays array with <empty> in first position

//STEP 5
let movies5 = ["Inception", "Interstellar", "The Dark Knight", "Arrival", "Gladiator", "Dune", "The Matrix"];

for (let index in movies5) {
    console.log(movies5[index]);
}

//STEP 6
let movies6 = ["Inception", "Interstellar", "The Dark Knight", "Arrival", "Gladiator", "Dune", "The Matrix"];

for (let movie of movies6) {
    console.log(movie);
}

//STEP 7
let movies7 = ["Inception", "Interstellar", "The Dark Knight", "Arrival", "Gladiator", "Dune", "The Matrix"];

for (let movie of movies7.sort()) {
    console.log(movie);
}

//STEP 8
let movies8 = ["Inception", "Interstellar", "The Dark Knight", "Arrival", "Gladiator", "Dune", "The Matrix"];
let leastFavMovies = ["Cats", "The Room", "Dragonball Evolution"];

console.log("Movies I like:\n");
for (let movie of movies8) {
    console.log(movie);
}

console.log("\nMovies I regret watching:\n");
for (let movie of leastFavMovies) {
    console.log(movie);
}

//STEP 9
let movies9 = movies8.concat(leastFavMovies);
console.log(movies9.sort().reverse());

//STEP 10
console.log(movies9[movies9.length - 1]);

//STEP 11
console.log(movies9[0]);

//STEP 12
let movies12 = ["Inception", "Interstellar", "The Dark Knight", "Arrival", "Gladiator", "Dune", "The Matrix"];
let leastFav12 = ["Cats", "The Room", "Dragonball Evolution"];

// Merge for replacement
let allMovies = movies12.concat(leastFav12);

// Find indices of disliked movies
let badIndexes = [];
for (let i = 0; i < allMovies.length; i++) {
    if (leastFav12.includes(allMovies[i])) {
        badIndexes.push(i);
    }
}

// Replace with movies you DO like
let replacements = ["Heat", "Blade Runner", "Whiplash"];

for (let i = 0; i < badIndexes.length; i++) {
    allMovies[badIndexes[i]] = replacements[i];
}

console.log(allMovies);

//STEP 13
let movies13 = [
    ["Inception", 1],
    ["Interstellar", 2],
    ["The Dark Knight", 3],
    ["Arrival", 4],
    ["Gladiator", 5]
];

// Filter out only the movie names (strings)
let movieNames = movies13.flat().filter(item => typeof item === "string");

console.log(movieNames);

//STEP 14
let employees = ["Zak", "Jessica", "Mark", "Fred", "Sally"];

let showEmployee = function(list) {
    console.log("Employees:\n");
    for (let employee of list) {
        console.log(employee.toUpperCase());
    }
};

showEmployee(employees);

//STEP 15
function filterValues(arr) {
    return arr.filter(value => value);
}

console.log(filterValues([58, '', 'abcd', true, null, false, 0]));

//STEP 16
function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

console.log(getRandomItem([1,2,3,4,5,6,7,8,9,10]));

//STEP 17
function getLargestNumber(arr) {
    return Math.max(...arr);
}

console.log(getLargestNumber([3, 99, 12, 45, 7]));
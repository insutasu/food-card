async function food(){
    let response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`
    
    ); 
    console.log(country);
    let obj = await response.json();
    let foodz = obj.meals;
    container.innerHTML = "";
    for(let food of foodz){
        let div = document.createElement("div");
        let h2 = document.createElement("h2");
        let img = document.createElement("img");
        div .className = " bg-green-200 shadow-sm";
        h2 .className = "title";
        img .className = "image";
        if( food.strMealThumb){
            img.src = food.strMealThumb
        }
        if(food.strMeal){
            h2.textContent = food . strMeal;
        }
        div .appendChild(img);
        div .appendChild(h2);
        container.appendChild(div); 
    }
}
let country ="";
const container = document.querySelector(`.container`);
let input =document.querySelector(".input");
const searchbtn = document.querySelector(".searchbtn");
console.log(searchbtn);
const searchbox = document.querySelector(`.searchbox`);
searchbtn.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("hello");
    country = searchbox.value.trim();
    if (country) {
        food();
    }
});

document.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        country = input.value.trim();
        if (country) {
            food();
        }
    }
});

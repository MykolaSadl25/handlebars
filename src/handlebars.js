const listRef = document.querySelector(".cafe-list");
import cafe from "./cafe.json";
import cafeTemplate from "./cafe-template.hbs";
console.log(cafe);
console.log(cafeTemplate);

listRef.innerHTML = cafeTemplate({cafe})

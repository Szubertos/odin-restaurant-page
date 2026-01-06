export const loadMenu = function loadMenu() {
    const content = document.getElementById("content");

    const container = document.createElement("div");
    container.id = "container";
    content.appendChild(container);

    const menu = document.createElement("label");
    menu.textContent = "Menu";
    menu.id = "menu";
    container.appendChild(menu);

    const menuCategory1 = document.createElement("div");
    menuCategory1.classList.add("menuCategory");
    container.appendChild(menuCategory1);

    const beverages = document.createElement("label");
    beverages.textContent = "Beverages";
    beverages.classList.add("menuChapter");
    menuCategory1.appendChild(beverages);

    const beveragesUl = document.createElement("ul");
    menuCategory1.appendChild(beveragesUl);

    const milk = document.createElement("li");
    const milkPrice = document.createElement("label");
    milk.textContent = "Milk ";
    milk.appendChild(milkPrice);
    milkPrice.classList.add("price");
    milkPrice.textContent = "2$";
    beveragesUl.appendChild(milk);

    const tea = document.createElement("li");
    const teaPrice = document.createElement("label");
    tea.textContent = "Tea ";
    tea.appendChild(teaPrice);
    teaPrice.classList.add("price");
    teaPrice.textContent = "1$";
    beveragesUl.appendChild(tea);

    const water = document.createElement("li");
    const waterPrice = document.createElement("label");
    water.textContent = "Water ";
    water.appendChild(waterPrice);
    waterPrice.classList.add("price");
    waterPrice.textContent = "5$";
    beveragesUl.appendChild(water);

    const vodka = document.createElement("li");
    const vodkaPrice = document.createElement("label");
    vodka.textContent = "Vodka ";
    vodka.appendChild(vodkaPrice);
    vodkaPrice.classList.add("price");
    vodkaPrice.textContent = "Free";
    beveragesUl.appendChild(vodka);

    const menuCategory2 = document.createElement("div");
    menuCategory2.classList.add("menuCategory");
    container.appendChild(menuCategory2);

    const meals = document.createElement("label");
    meals.textContent = "Meals";
    meals.classList.add("menuChapter");
    menuCategory2.appendChild(meals);

    const mealsUl = document.createElement("ul");
    menuCategory2.appendChild(mealsUl);

    const grilledChicken = document.createElement("li");
    const grilledChickenPrice = document.createElement("label");
    grilledChicken.textContent = "Grilled Chicken ";
    grilledChicken.appendChild(grilledChickenPrice);
    grilledChickenPrice.classList.add("price");
    grilledChickenPrice.textContent = "10$";
    mealsUl.appendChild(grilledChicken);

    const chickenStrips = document.createElement("li");
    const chickenStripsPrice = document.createElement("label");
    chickenStrips.textContent = "Chicken Strips ";
    chickenStrips.appendChild(chickenStripsPrice);
    chickenStripsPrice.classList.add("price");
    chickenStripsPrice.textContent = "8$";
    mealsUl.appendChild(chickenStrips);

    const chickenNuggets = document.createElement("li");
    const chickenNuggetsPrice = document.createElement("label");
    chickenNuggets.textContent = "Chicken Nuggets ";
    chickenNuggets.appendChild(chickenNuggetsPrice);
    chickenNuggetsPrice.classList.add("price");
    chickenNuggetsPrice.textContent = "9$";
    mealsUl.appendChild(chickenNuggets);

    const box = document.createElement("li");
    const boxPrice = document.createElement("label");
    box.textContent = "Vodka ";
    box.appendChild(boxPrice);
    boxPrice.classList.add("price");
    boxPrice.textContent = "20$";
    mealsUl.appendChild(box);

    const menuCategory3 = document.createElement("div");
    menuCategory3.classList.add("menuCategory");
    container.appendChild(menuCategory3);

    const desserts = document.createElement("label");
    desserts.textContent = "Desserts";
    desserts.classList.add("menuChapter");
    menuCategory3.appendChild(desserts);

    const dessertsUl = document.createElement("ul");
    menuCategory3.appendChild(dessertsUl);

    const chocolateCake = document.createElement("li");
    const chocolateCakePrice = document.createElement("label");
    chocolateCake.textContent = "Chocolate Cake ";
    chocolateCake.appendChild(chocolateCakePrice);
    chocolateCakePrice.classList.add("price");
    chocolateCakePrice.textContent = "5$";
    dessertsUl.appendChild(chocolateCake);

    const cookies = document.createElement("li");
    const cookiesPrice = document.createElement("label");
    cookies.textContent = "Chicken Strips ";
    cookies.appendChild(cookiesPrice);
    cookiesPrice.classList.add("price");
    cookiesPrice.textContent = "4$";
    dessertsUl.appendChild(cookies);

    const proteinShake = document.createElement("li");
    const proteinShakePrice = document.createElement("label");
    proteinShake.textContent = "Protein Shake ";
    proteinShake.appendChild(proteinShakePrice);
    proteinShakePrice.classList.add("price");
    proteinShakePrice.textContent = "2$";
    dessertsUl.appendChild(proteinShake);
}
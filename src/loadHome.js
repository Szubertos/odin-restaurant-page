export const loadHome = function loadHome() {
    const content = document.getElementById("content");

    const container = document.createElement("div");
    container.id = "container";
    content.appendChild(container);

    const restaurantName = document.createElement("label");
    restaurantName.id = "restaurantName";
    restaurantName.textContent = "Nikodem's Grilled Chicken House";
    container.appendChild(restaurantName);

    const cell1 = document.createElement("div");
    cell1.classList.add("cell");
    container.appendChild(cell1);

    const userReview = document.createElement("p");
    userReview.textContent = "I like this restaturant. Affordable, cheap and doesn't cost too much. The grilled chicken is fat, spicy and crispy. One might say it even tastes good.";
    cell1.appendChild(userReview);

    const derek = document.createElement("label");
    derek.classList.add("cellTitle");
    derek.textContent = "Derek The Delightful";
    cell1.appendChild(derek);

    const cell2 = document.createElement("div");
    cell2.classList.add("cell");
    container.appendChild(cell2);

    const hours = document.createElement("label");
    hours.textContent = "Hours";
    hours.classList.add("cellTitle");
    cell2.appendChild(hours);

    const ul = document.createElement("ul");
    cell2.appendChild(ul);

    const li1 = document.createElement("li");
    li1.textContent = "Monday: 9:00-17:00";
    ul.appendChild(li1);

    const li2 = document.createElement("li");
    li1.textContent = "Tuesday: 9:00-17:0";
    ul.appendChild(li2);

    const li3 = document.createElement("li");
    li1.textContent = "Wednesday: 9:00-17:00";
    ul.appendChild(li3);

    const li4 = document.createElement("li");
    li1.textContent = "Thursday: 9:00-17:00";
    ul.appendChild(li4);

    const li5 = document.createElement("li");
    li1.textContent = "Friday: 9:00-17:00";
    ul.appendChild(li5);

    const li6 = document.createElement("li");
    li1.textContent = "Saturday: 9:00-17:00";
    ul.appendChild(li6);

    const li7 = document.createElement("li");
    li1.textContent = "Sunday: 9:00-17:00";
    ul.appendChild(li7);

    const cell3 = document.createElement("div");
    cell3.classList.add("cell");
    container.appendChild(cell3);

    const location = document.createElement("label");
    location.classList.add("cellTitle");
    location.textContent = "Location";
    cell3.appendChild(location);

    const address = document.createElement("label");
    address.textContent = "Wroclaw, Grodzka 60";
    cell3.appendChild(address);

}
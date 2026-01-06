console.log("Hello");
import "./styles.css";
import {loadContact} from "./loadContact.js";
import {loadHome} from "./loadHome.js";
import {loadMenu} from "./loadMenu.js";

//loadHome();
//loadMenu();
//loadContact();

const homeBtn = document.getElementById("homeBtn");
const menuBtn = document.getElementById("menuBtn");
const contactBtn = document.getElementById("contactBtn");

let activeBtn = homeBtn;
loadHome();

homeBtn.addEventListener("click", function(){
    if (activeBtn == homeBtn) {
        return;
    } else {
        const contentDiv = document.getElementById("container");
        contentDiv.remove();
        loadHome();
        activeBtn = homeBtn;
        homeBtn.classList.add("activeButton");
        menuBtn.classList.remove("activeButton");
        contactBtn.classList.remove("activeButton");
    }
})

menuBtn.addEventListener("click", function(){
    if (activeBtn == menuBtn) {
        return;
    } else {
        const contentDiv = document.getElementById("container");
        contentDiv.remove();
        loadMenu();
        activeBtn = menuBtn;
        menuBtn.classList.add("activeButton");
        homeBtn.classList.remove("activeButton");
        contactBtn.classList.remove("activeButton");
    }
})

contactBtn.addEventListener("click", function(){
    if (activeBtn == contactBtn) {
        return;
    } else {
        const contentDiv = document.getElementById("container");
        contentDiv.remove();
        loadContact();
        activeBtn = contactBtn;
        contactBtn.classList.add("activeButton");
        menuBtn.classList.remove("activeButton");
        homeBtn.classList.remove("activeButton");
    }
})
import "./styles.css";
import createHome from "./landingPage.js";
import createMenu from "./menuPage.js";
import createAbout from "./aboutPage.js"

const container = document.querySelector('#content');
const homeButton = document.querySelector('#home-button');
const menuButton = document.querySelector('#menu-button');
const aboutButton = document.querySelector('#about-button');

container.replaceChildren(createHome());

homeButton.addEventListener('click',() =>{
    container.replaceChildren(createHome());
})

menuButton.addEventListener('click',() =>{
    container.replaceChildren(createMenu());
})

aboutButton.addEventListener('click',() =>{
    container.replaceChildren(createAbout());
})


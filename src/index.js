import  "./style.css";
import {createHomePage} from "./homepage.js";
import {menuItems} from './menu.js';
import {aboutCafe} from './about.js';

//createHomePage();
//menuItems();
//aboutCafe();
createHomePage();
const selectedButton = document.querySelectorAll('button');
const contentDiv = document.querySelector('#content');

selectedButton.forEach(button=>{
    button.addEventListener('click', function(){
        if(button.id=='home-button')
            {
                contentDiv.textContent='';
                createHomePage();
            }
        else if(button.id==='menu-button')
             {
                contentDiv.textContent='';
                menuItems();
            }
        else if(button.id==='about-button')
             {
                contentDiv.textContent='';
                aboutCafe();
            }
    })
})
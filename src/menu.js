import './menustyle.css';

import sandwichImage from './menu_images/sandwich.jpg';
import pizzaImage from './menu_images/pizza.jpg' ;
import latteImage from './menu_images/latte.png';
import mojitoImage from './menu_images/mojito.jpg';

const masterContainer = document.getElementById('content');
masterContainer.classList.add('master-container');
export function menuItems(){
    const container1 = document.createElement('div');
    const container2 = document.createElement('div');
    const container3 = document.createElement('div');
    const container4 = document.createElement('div');
    const menuHeading = document.createElement('h3');

    masterContainer.appendChild(menuHeading);
    masterContainer.appendChild(container1);
    masterContainer.appendChild(container2);
    masterContainer.appendChild(container3);
    masterContainer.appendChild(container4);

    container1.classList.add('menu-items-container');
    container2.classList.add('menu-items-container');
    container3.classList.add('menu-items-container');
    container4.classList.add('menu-items-container');

    menuHeading.textContent='Our Menu';

    const sandwichPhoto = document.createElement('img');
    const sandwichTitle = document.createElement('div');
    const sandwichDescription = document.createElement('div');
    const sandwichPrice = document.createElement('div');
    const sandwichAllText=document.createElement('div');

    sandwichPhoto.classList.add('menu-item-image');
    sandwichTitle.classList.add('menu-item-title');
    sandwichDescription.classList.add('menu-item-description');
    sandwichPrice.classList.add('menu-item-price');
    sandwichAllText.classList.add('menu-item-all-text');

    const pizzaPhoto = document.createElement('img');
    const pizzaTitle = document.createElement('div');
    const pizzaDescription = document.createElement('div');
    const pizzaPrice = document.createElement('div');
    const pizzaAllText = document.createElement('div');

    pizzaPhoto.classList.add('menu-item-image');
    pizzaTitle.classList.add('menu-item-title');
    pizzaDescription.classList.add('menu-item-description');
    pizzaPrice.classList.add('menu-item-price');
    pizzaAllText.classList.add('menu-item-all-text');

    const lattePhoto = document.createElement('img');
    const latteTitle = document.createElement('div');
    const latteDescription = document.createElement('div');
    const lattePrice = document.createElement('div');
    const latteAllText = document.createElement('div');

    lattePhoto.classList.add('menu-item-image');
    latteTitle.classList.add('menu-item-title');
    latteDescription.classList.add('menu-item-description');
    lattePrice.classList.add('menu-item-price');
    latteAllText.classList.add('menu-item-all-text');

    const mojitoPhoto = document.createElement('img');
    const mojitoTitle = document.createElement('div');
    const mojitoDescription = document.createElement('div');
    const mojitoPrice = document.createElement('div');
    const mojitoAllText = document.createElement('div');

    mojitoPhoto.classList.add('menu-item-image');
    mojitoTitle.classList.add('menu-item-title');
    mojitoDescription.classList.add('menu-item-description');
    mojitoPrice.classList.add('menu-item-price');
    mojitoAllText.classList.add('menu-item-all-text');

    container1.appendChild(sandwichPhoto);
    container1.appendChild(sandwichAllText);
    sandwichAllText.appendChild(sandwichTitle);
    sandwichAllText.appendChild(sandwichDescription);
    sandwichAllText.appendChild(sandwichPrice);

    sandwichPhoto.src=sandwichImage;
    sandwichTitle.textContent="The Classic Multilayered Sanndwich";
    sandwichDescription.textContent='Enjoy the classic multilayer sandwich enriched with goodness of whole wheat bread and veggies and layers of special sauces and ingredients';
    sandwichPrice.textContent='INR 200';

    container2.appendChild(pizzaPhoto);
    container2.appendChild(pizzaAllText);
    pizzaAllText.appendChild(pizzaTitle);
    pizzaAllText.appendChild(pizzaDescription);
    pizzaAllText.appendChild(pizzaPrice);

    pizzaPhoto.src = pizzaImage;
    pizzaTitle.textContent = "Deluxe Cheesy Pizza";
    pizzaDescription.textContent = "Savor the ultimate cheesy pizza with fresh toppings, mozzarella, and our signature tomato sauce.";
    pizzaPrice.textContent = "INR 450";

    container3.appendChild(lattePhoto);
    container3.appendChild(latteAllText);
    latteAllText.appendChild(latteTitle);
    latteAllText.appendChild(latteDescription);
    latteAllText.appendChild(lattePrice);

    lattePhoto.src = latteImage;
    latteTitle.textContent = "Cappuccino Latte";
    latteDescription.textContent = "A smooth and creamy cappuccino latte made from freshly brewed espresso and steamed milk.";
    lattePrice.textContent = "INR 250";

    container4.appendChild(mojitoPhoto);
    container4.appendChild(mojitoAllText);
    mojitoAllText.appendChild(mojitoTitle);
    mojitoAllText.appendChild(mojitoDescription);
    mojitoAllText.appendChild(mojitoPrice);

    mojitoPhoto.src = mojitoImage;
    mojitoTitle.textContent = "Classic Mojito";
    mojitoDescription.textContent = "Refreshing mint mojito with lime, sugar, and sparkling soda to lift your spirits.";
    mojitoPrice.textContent = "INR 300";

}
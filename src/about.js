const masterContainer = document.getElementById('content');

export function aboutCafe (){
const aboutHeading = document.createElement('h3');
const aboutStory = document.createElement('div');

masterContainer.appendChild(aboutHeading);
masterContainer.appendChild(aboutStory);

aboutHeading.textContent='Our Sotry';
aboutStory.textContent='Started by a group of friends in the year 2018, Beanchwich is a place to hangout with friends. Our philosphy is simple we aim to provie a place for friends to chill and relax.Regarding the food it will be high in taste and light on both your pocket and tummy. Come let\'s join the tribe!!!';


}

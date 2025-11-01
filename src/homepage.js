import homePageImage from "./bwhome.png";
const containerDiv= document.getElementById('content');
export function createHomePage (){
    //create four elments to be shown on home page
    const welcomeMessage = document.createElement('div');
    const welcomeImage = document.createElement('img');
    const welcomePara1 = document.createElement('div');
    const welcomePara2 = document.createElement('div');

    containerDiv.appendChild(welcomeMessage);
    containerDiv.appendChild(welcomeImage);
    containerDiv.appendChild(welcomePara1);
    containerDiv.appendChild(welcomePara2);

    welcomeMessage.textContent='Welcome to BeanWich';
    welcomePara1.textContent='Here at Beanwich we promise you two things good food and good vibes, everything else will flow when friends will meet and emotions will be high.';
    welcomePara2.textContent='Comeon lets have a sip and take a dip in one of the calm spots of world to cherish your buddies!!!';
    welcomeImage.src=homePageImage;
    welcomeImage.id='home-image';
}


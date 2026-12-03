
import foodImage from './images/food.svg';

export default function createHome () {
const div = document.createElement('div');
const headToAdd = document.createElement('h1');
const paraToAdd = document.createElement('p');
const imgToAdd = document.createElement('img');

headToAdd.textContent='Welcome to Keeb\'s';
paraToAdd.textContent='Jimmity Crickets we make good food!';
imgToAdd.src=foodImage;
imgToAdd.alt='Restaurant Image';

div.append(headToAdd, paraToAdd, imgToAdd);

return div }


export default function createMenu () {
const div = document.createElement('div');
const item1Div = document.createElement('div');
const item1Name = document.createElement('h2');
const item1Price = document.createElement('p');
const item1Description = document.createElement('p');

item1Name.textContent = 'Burger';
item1Price.textContent = '$11.99';
item1Description.textContent = 'Smash burger with wake sauce, bacon and cheese';
item1Div.append(item1Name, item1Price, item1Description);

const item2Div = document.createElement('div');
const item2Name = document.createElement('h2');
const item2Price = document.createElement('p');
const item2Description = document.createElement('p');

item2Name.textContent = 'Fries';
item2Price.textContent = '$5.99';
item2Description.textContent = 'Salty fries';
item2Div.append(item2Name, item2Price, item2Description);


div.append(item1Div, item2Div);

return div;
}
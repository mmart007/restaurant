export default function createAbout () {
const div = document.createElement('div');
const contact1Div = document.createElement('div');
const contact1Name = document.createElement('h2');
const contact1Email = document.createElement('p');
const contact1Position = document.createElement('p');

contact1Name.textContent = 'Johnny Smith';
contact1Email.textContent = '$jman@burgs.com';
contact1Position.textContent = 'Chief Burger Officer';
contact1Div.append(contact1Name, contact1Email, contact1Position);

const contact2Div = document.createElement('div');
const contact2Name = document.createElement('h2');
const contact2Email = document.createElement('p');
const contact2Position = document.createElement('p');

contact2Name.textContent = 'Sarah Johnson';
contact2Email.textContent = 'sj@burgs.com';
contact2Position.textContent = 'CFO: Chief Fries Officer';
contact2Div.append(contact2Name, contact2Email, contact2Position);


div.append(contact1Div, contact2Div);

return div;
}
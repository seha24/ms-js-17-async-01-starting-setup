const button = document.querySelector('button');
const output = document.querySelector('p');

/*  --1
function trackUserHandler() {
  console.log('Clicked!');
}
*/

function trackUserHandler() {
  navigator.geolocation.getCurrentPosition(
    (posData) => {
      console.log(posData);
    },
    (error) => {
      console.log(error);
    },
  );

  console.log('Getting postion....');
}

button.addEventListener('click', trackUserHandler);

/*  --1
let result = 0;
for (let i = 0; i < 10000000; i++) {
  result += i;
}

console.log(result);
*/

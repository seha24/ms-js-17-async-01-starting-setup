const button = document.querySelector('button');
const output = document.querySelector('p');

/*  --1
function trackUserHandler() {
  console.log('Clicked!');
}
*/

/* --2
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
*/

const getPosition = (opts) => {
  const promise = new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (success) => {
        resolve(success);
      },
      (error) => {
        reject(error);
      },
      opts,
    );
  });
  return promise;
};

const setTimer = (duration) => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Done!');
    }, duration);
  });

  return promise;
};

function trackUserHandler() {
  let positionData;

  getPosition()
    .then((posData) => {
      positionData = posData;
      return setTimer(2000);
    })
    .catch((err) => {
      console.log(err);
      return ' msg from catch block';
    })
    .then((data) => {
      console.log(data, positionData);
    });

  setTimer(1000).then((data) => {
    console.log('Timer Done!');
  });

  console.log('Getting postion....');
}

/* --3
function trackUserHandler() {
  navigator.geolocation.getCurrentPosition(
    (posData) => {
      setTimeout(() => {
        console.log(posData);
      }, 2000);
    },
    (error) => {
      console.log(error);
    },
  );

  setTimeout(() => {
    console.log('timer done!');
  }, 0); //!!  0
  console.log('Getting postion....');
}
*/

button.addEventListener('click', trackUserHandler);

/*  --1
let result = 0;
for (let i = 0; i < 10000000; i++) {
  result += i;
}

console.log(result);
*/

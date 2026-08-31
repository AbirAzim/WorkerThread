const { Worker } = require('node:worker_threads');

const worker = new Worker('./worker.js');
const worker2 = new Worker('./anotherWorker.js');

function myBigFunction() {
	for (let i = 0; i < 10000000000; i++) {
		let sum = 0;
		if (i % 125 === 0) {
			sum += i;
		}
	}

	console.log(sum);
}

function myTestFunction() {
	worker.postMessage('halar fala');
}

function myTestFunction1() {
	worker2.postMessage('halar fala2');
}

function bolFunction() {
	console.log('abc');
}

bolFunction();
myTestFunction();
myTestFunction1();

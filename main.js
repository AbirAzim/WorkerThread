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

worker.on('message', (messageFromWorker) => {
	console.log('Main thread received:', messageFromWorker);

	// Cleanly exit after receiving the response
	worker.terminate();
});

// Listen for errors or worker exit
worker.on('error', (err) => console.error('Worker error:', err));
worker.on('exit', (code) => {
	if (code !== 0) console.error(`Worker stopped with exit code ${code}`);
});

myTestFunction1();

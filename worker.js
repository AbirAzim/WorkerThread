const { parentPort } = require('node:worker_threads');

// Listen for messages sent from the main thread
parentPort.on('message', (message) => {
	console.log('Message received in worker:', message);
	let sum = 0;
	for (let i = 0; i < 1000000000; i++) {
		if (i % 125 === 0) {
			sum += i;
		}
	}

	console.log(sum);
	parentPort.postMessage(`Hello from worker! Processed: "${sum}"`);
	process.exit(0); // need it to exit
});

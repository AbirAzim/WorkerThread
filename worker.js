const { parentPort } = require('node:worker_threads');

// Listen for messages sent from the main thread
parentPort.on('message', (message) => {
	console.log('Message received in worker:', message);
});

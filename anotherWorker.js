const { parentPort } = require('node:worker_threads');

// Listen for messages sent from the main thread
parentPort.on('message', (message) => {
	console.log('Message received in worker:', message);
	process.exit(0); // need it to exit
});

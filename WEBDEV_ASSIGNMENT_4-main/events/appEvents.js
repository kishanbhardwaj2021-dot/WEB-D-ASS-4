const EventEmitter = require('events');
const appEvents = new EventEmitter();

appEvents.on('user:registered', (email) => {
  console.log(`[EVENT] New user registered: ${email}`);
});

appEvents.on('note:created', ({ userId, title }) => {
  console.log(`[EVENT] Note "${title}" created by user ${userId}`);
});

module.exports = appEvents;
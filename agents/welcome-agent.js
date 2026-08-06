const { DNotifier } = require("@dnotifier-realtime/dnotifier");

const notifier = new DNotifier({
  appId: 'YOUR-APP-ID',
  secret: 'YOUR-SECRET',
  transport: "http",
  userId: "ham-5566",
  onConnected: () => console.log("Connected"),
  onMessage: (msg) => console.log(msg.payload.toJSON()),
  onDisconnected: () => console.log("Disconnected"),
});

const welcomeAgent = async function run(params) {
    console.log(params.message);
    await notifier.connect();

    const response = await notifier.sendAI({
      senderId: "ham-5566",
      message: {
        useKnowledgeBase: false,
        messages: [
          {
            role: "system",
            content:
              "You are a helpful support agent. Answer in under 100 words.",
          },
          { role: "user", content: params.message },
        ],
      },
      saveHistory: true,
    });

    return response;
}

module.exports = welcomeAgent;
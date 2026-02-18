const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "consumer-service",
  brokers: ["kafka:9092"],
});

const consumer = kafka.consumer({
  groupId: "event-group",
});

async function startConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: "data-events", fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const data = JSON.parse(message.value.toString());

      console.log("Processing event:", data);
any
      // Simulate processing logic
      await processEvent(data);
    },
  });
}

async function processEvent(data) {
  // Example: pretend to store analytics
  console.log("Processed for analytics:", data.userId);
}

startConsumer();
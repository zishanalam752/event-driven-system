const express = require("express");
const { Kafka } = require("kafkajs");

const app = express();
app.use(express.json());

const kafka = new Kafka({
  clientId: "producer-service",
  brokers: ["kafka:9092"],
});

const producer = kafka.producer();

async function startProducer() {
  await producer.connect();
  console.log("Producer connected");
}

startProducer();

app.post("/publish", async (req, res) => {
  try {
    const event = req.body;

    await producer.send({
      topic: "data-events",
      messages: [
        {
          key: String(event.userId),
          value: JSON.stringify(event),
        },
      ],
    });

    res.send({ status: "Event published" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error publishing event");
  }
});

app.listen(3000, () => {
  console.log("Producer running on port 3000");
});
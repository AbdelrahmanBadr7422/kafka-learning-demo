
const { Kafka } = require('kafkajs');

const kafkaHost = 'localhost:9092';
const topic = 'fancy-topic';

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  const kafka = new Kafka({
    clientId: 'my-producer',
    brokers: [kafkaHost],
  });

  const producer = kafka.producer();

  try {
    // Connect to Kafka
    await producer.connect();

    console.log('Connected to Kafka successfully!');

    let i = 0;

    while (true) {
      const message = {
        key: String(i),
        value: `message #${i}`,
      };

      // Send message
      const result = await producer.send({
        topic: topic,
        messages: [message],
      });

      // Get partition and offset
      const { partition, baseOffset } = result[0];

      console.log(
        `Sent message: ${message.value}, partition: ${partition}, offset: ${baseOffset}`
      );

      i++;

      // Wait 1 second
      await sleep(1000);
    }

  } catch (error) {
    console.error('Kafka Producer Error:', error);
  } finally {
    await producer.disconnect();
  }
}

main();

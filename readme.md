Kafka Learning Demo 🚀

1. Start Kafka & Zookeeper
   bash
   docker compose up -d

2. Create Topic
   bash
   docker exec kafka kafka-topics.sh --create --topic fancy-topic --bootstrap-server localhost:9092 --partitions 3 --replication-factor 1

3. Run Producer

Open a new terminal:

bash
cd producer
npm install
node producer.js

The Producer will send a new message every second.

4. Run Consumer

Open another terminal:

bash
cd consumer
mvn spring-boot:run

5. Run Multiple Consumers

Open a separate terminal for each Consumer and run:

bash
cd consumer
mvn spring-boot:run

Repeat the command to start as many Consumers as you want.

Note: All Consumers belong to the same Consumer Group: consumer-group1.

6. List All Topics
   bash
   docker exec kafka kafka-topics.sh --list --bootstrap-server localhost:9092

7. Describe Topic
   bash
   docker exec kafka kafka-topics.sh --describe --topic fancy-topic --bootstrap-server localhost:9092

8. List Consumer Groups
   bash
   docker exec kafka kafka-consumer-groups.sh --bootstrap-server localhost:9092 --list

9. Describe Consumer Group
   bash
   docker exec kafka kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group consumer-group1

10. View Kafka Logs
    bash
    docker compose logs -f kafka

11. Stop Kafka & Zookeeper
    bash
    docker compose down

12. Start Again
    bash
    docker compose up -d

Important Notes
Start Kafka and Zookeeper before running the Producer or Consumers.
Create the Topic before sending messages.
Run only one Producer instance.
Run each Consumer in a separate terminal.
All Consumers use the same Consumer Group.
The Topic has 3 Partitions.
You can increase the number of Consumers without changing the code.
Only 3 Consumers can actively consume from the 3 Partitions at the same time within the same Consumer Group.

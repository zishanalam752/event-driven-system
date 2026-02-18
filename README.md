# Event-Driven System

A scalable event-driven application built with Node.js featuring producer and consumer services communicating through a message broker.

## Project Overview

This project demonstrates a distributed event-driven architecture with:
- **Producer**: Generates and publishes events
- **Consumer**: Subscribes to and processes events
- **Docker Compose**: Orchestrates services and dependencies

## Project Structure

```
event-driven-system/
├── producer/              # Event producer service
│   ├── producer.js       # Producer logic
│   ├── package.json      # Dependencies
│   └── Dockerfile        # Container configuration
├── consumer/             # Event consumer service
│   ├── consumer.js       # Consumer logic
│   ├── package.json      # Dependencies
│   └── Dockerfile        # Container configuration
├── docker-compose.yml    # Service orchestration
└── README.md            # This file
```

## Prerequisites

- Docker
- Docker Compose
- Node.js (optional, for local development)

## Getting Started

### Using Docker Compose

1. Clone or navigate to the project directory:
```bash
cd event-driven-system
```

2. Start all services:
```bash
docker-compose up
```

3. The services will automatically start and begin communicating through the event broker.

### Local Development

1. Install producer dependencies:
```bash
cd producer
npm install
```

2. Install consumer dependencies:
```bash
cd consumer
npm install
```

3. Run services individually (ensure message broker is running):
```bash
# Terminal 1 - Run producer
node producer/producer.js

# Terminal 2 - Run consumer
node consumer/consumer.js
```

## Services

### Producer Service
Generates and publishes events to the message broker. Configure event generation parameters in `producer/producer.js`.

### Consumer Service
Subscribes to events and processes them. Implement custom business logic in `consumer/consumer.js`.

## Configuration

Modify the following files to customize behavior:
- `producer/producer.js` - Event generation and publishing logic
- `consumer/consumer.js` - Event processing logic
- `docker-compose.yml` - Service configuration and environment variables

## Development

To modify and rebuild images:

```bash
# Rebuild after making changes
docker-compose up --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## API & Communication

Services communicate through the message broker configured in `docker-compose.yml`. Events follow a standard format for producer-consumer interaction.

## Troubleshooting

- **Services not connecting**: Ensure the message broker is running and services can reach it
- **Build failures**: Verify Docker and Docker Compose are installed and up to date
- **Port conflicts**: Check available ports and update docker-compose.yml if needed

## Contributing

Contributions are welcome. Please ensure:
- Code follows project style
- Services remain event-driven architecture compliant
- Docker configuration is maintained

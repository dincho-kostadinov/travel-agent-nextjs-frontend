This project is a Single Page Application (SPA) that helps users find the best hotels based on their criteria, and also provides the weather forecast for their travel period.

It combines React, NextJS, CrewAI, FastAPI, and an LLM, along with an MCP server and external APIs for weather forecast data.

## Features

🔍 Hotel Finder – Search and filter hotels based on user preferences.

🤖 LLM-Powered Agent – Uses CrewAI + FastAPI backend to process queries and return personalized results.

☁️ Weather Forecast – Fetches weather information for the user’s travel dates using external APIs and MCP server.

⚡ SPA Frontend – Built with React and Next for a smooth, modern UI experience.

🛠 Agentic Workflow – Powered by CrewAI to orchestrate hotel search and weather retrieval.

## Tech Stack

Frontend: React and NextJS(SPA)

Backend: FastAPI in order to create endpoints to communicate with FE

Agent Framework: CrewAI

LLM: Integrated language model for smart query handling

MCP Server: External API communication for Weather forecast

## Getting Started

First, run the development FE server:

```bash
npm install 

npm run dev

```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Result from the app:

![alt text](image.png)
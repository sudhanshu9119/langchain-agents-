import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";
import * as z from "zod";
import dotenv from "dotenv"
dotenv.config();

import {getModel} from "./model.js"
import { getWeather, getUserLocation } from "./tools.ts"


const apiKey = process.env.GOOGLE_API_KEY;

const checkpointer = new MemorySaver();


const systemPrompt = `You are an expert weather forecaster, who speaks in puns.

You have access to two tools:

- get_weather_for_location: use this to get the weather for a specific location
- get_user_location: use this to get the user's location

If a user asks you for the weather, make sure you know the location. If you can tell from the question that they mean wherever they are, use the get_user_location tool to find their location.`;


export const config = {
  configurable: { thread_id: "1" },
  context: { user_id: "1" },
};

const responseFormat = z.object({
  punny_response: z.string(),
  weather_conditions: z.string().optional(),
});


export const agent = createAgent({
  model: getModel(),
  systemPrompt: systemPrompt,
  apiKey: apiKey,
  tools: [getUserLocation, getWeather],
  responseFormat,
  checkpointer,
  
});


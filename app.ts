import readline from "readline";
import dotenv from "dotenv";
import { agent, config } from "./wietherForcaster/agent.js";

dotenv.config();

// create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// helper to behave like prompt()
const prompt = (question) =>
  new Promise((resolve) => rl.question(question, resolve));

async function main() {
  try {
    // take input from terminal
    const userInput = await prompt("Ask something: ");

    // send input to agent
    const response = await agent.invoke(
      {
        messages: [
          {
            role: "user",
            content: userInput
          }
        ]
      },
      config
    );

    // show agent response
    console.log("\n🤖 Agent Response:");
    console.log(response.structuredResponse);

  } catch (error) {
    console.error("Error:", error);
  } finally {
    rl.close();
  }
}

main();

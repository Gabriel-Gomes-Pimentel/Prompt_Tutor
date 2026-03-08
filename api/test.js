const axios = require('axios');

async function testEngine() {
    console.log("Sending a simulated developer prompt to the Intelligence Engine...");

    const samplePrompt = "I need to add a Redis cache layer to store the generated prompts temporarily. Also, make sure the API rate limits users to 100 requests per minute to prevent abuse.";

    try {
        const response = await axios.post('http://localhost:3000/api/analyze-prompt', {
            developerPrompt: samplePrompt
        });

        console.log("✅ Intelligence Engine processed the prompt successfully!");
        console.log("Evolution Details:");
        console.log(JSON.stringify(response.data.evolutionResult, null, 2));

    } catch (error) {
        console.error("❌ Engine Test Failed:");
        if (error.response) {
            console.error(error.response.data);
        } else {
            console.error(error.message);
        }
    }
}

testEngine();

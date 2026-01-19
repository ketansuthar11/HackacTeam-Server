const { generateEmbedding } = require("./services/ai/embeddings");

(async () => {
    try {
        const embedding = await generateEmbedding(
            "I am a frontend developer"
        );

        console.log("Embedding length:", embedding.length);
    } catch (err) {
        console.error("Error:", err);
    }
})();

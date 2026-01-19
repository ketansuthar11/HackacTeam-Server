const { execFile } = require("child_process");
const path = require("path");

function generateEmbedding(text) {
    return new Promise((resolve, reject) => {
        const scriptPath = path.join(__dirname, "embedding.py");
        execFile(
            "py",                       // ✅ Python launcher
            [scriptPath, text],         // ✅ correct path + argument
            { maxBuffer: 1024 * 1024 }, // buffer safety
            (error, stdout, stderr) => {
                if (error) {
                    console.error("Python error:", stderr);
                    return reject(error);
                }

                try {
                    const embedding = JSON.parse(stdout);
                    resolve(embedding);
                } catch (e) {
                    reject(new Error("Failed to parse Python output"));
                }
            }
        );
    });
}

module.exports = { generateEmbedding };

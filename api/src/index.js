const dotenv = require("dotenv");
const path = require("path");
dotenv.config({ path: path.resolve(__dirname, "../.env") });
const express = require("express");
const { analyzePromptAndEvolve } = require("./engine");

const app = express();
app.use(express.json());
app.use(express.static(path.resolve(__dirname, "../public")));

const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/", (req, res) => {
  res.sendFile(path.resolve(__dirname, "../public/index.html"));
});

app.post("/api/analyze-prompt", async (req, res) => {
  try {
    const { developerPrompt } = req.body;
    
    if (!developerPrompt) {
      return res.status(400).json({ error: "developerPrompt é obrigatório" });
    }

    console.log(`[Engine] Recebendo interação...`);
    
    // Chama o mecanismo de inteligência de arquitetura
    const evolutionResult = await analyzePromptAndEvolve(developerPrompt);

    res.json({
      success: true,
      message: "Inteligência arquitetural aplicada com sucesso",
      evolutionResult,
    });
  } catch (err) {
    console.error(`[Erro] Falha na análise:`, err);
    res.status(500).json({ error: "Falha ao processar prompt", details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`API de Inteligência de Arquitetura ouvindo na porta ${PORT}`);
});

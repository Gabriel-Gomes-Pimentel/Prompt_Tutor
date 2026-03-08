const promptInput = document.getElementById("promptInput");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");
const resultEl = document.getElementById("result");

function setLoading(isLoading) {
  sendBtn.disabled = isLoading;
  sendBtn.textContent = isLoading ? "Analisando..." : "Analisar Prompt";
}

sendBtn.addEventListener("click", async () => {
  const developerPrompt = promptInput.value.trim();

  if (!developerPrompt) {
    resultEl.textContent = "Digite um prompt antes de enviar.";
    return;
  }

  setLoading(true);
  resultEl.textContent = "Enviando requisição...";

  try {
    const response = await fetch("/api/analyze-prompt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ developerPrompt })
    });

    const data = await response.json();

    if (!response.ok) {
      resultEl.textContent = JSON.stringify({
        status: response.status,
        ...data
      }, null, 2);
      return;
    }

    resultEl.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    resultEl.textContent = JSON.stringify({
      error: "Falha de rede ao chamar a API",
      details: error.message
    }, null, 2);
  } finally {
    setLoading(false);
  }
});

clearBtn.addEventListener("click", () => {
  promptInput.value = "";
  resultEl.textContent = "Nenhuma requisição enviada ainda.";
});

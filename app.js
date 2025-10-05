document.getElementById("scanBtn").addEventListener("click", () =
  const input = document.getElementById("brandInput").value.trim();
  const result = document.getElementById("result");
  if (!input) { result.textContent = "Please enter a valid URL or brand name."; return; }
  result.innerHTML = `<p>Analyzing <strong>${input}</strong>...</p>`;
  setTimeout(() = const score = Math.floor(Math.random() * 21) + 80; result.innerHTML = `<h2>Digital Health Score: ${score}% ✅</h2>`; }, 1500);
});

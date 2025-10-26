function verificarSenha() {
  const senha = document.getElementById("senha").value;
  const erro = document.getElementById("erro");

  // Defina aqui a senha correta:
  const senhaCorreta = "decifre";

  if (senha === senhaCorreta) {
    window.location.href = "next.html";
  } else {
    erro.textContent = "Senha incorreta. Tente novamente.";
  }
}
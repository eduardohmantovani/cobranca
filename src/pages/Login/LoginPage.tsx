import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

export default function LoginPage() {
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className={styles.container}>
      {/* LADO ESQUERDO */}
      <div className={styles.left}>
        <h1>Advion</h1>
        <p>
          Plataforma completa para gestão jurídica, contratos e cobranças.
        </p>

        <div className={styles.highlight}>
          <span>✔ Controle de contratos</span>
          <span>✔ Gestão financeira</span>
          <span>✔ Equipe e permissões</span>
        </div>
      </div>

      {/* LOGIN */}
      <div className={styles.card}>
        <h2 className={styles.title}>Acessar sistema</h2>

        <form onSubmit={handleLogin}>
          <div className={styles.formGroup}>
            <label>CPF ou CNPJ</label>
            <input
              type="text"
              value={cpfCnpj}
              onChange={(e) => setCpfCnpj(e.target.value)}
              placeholder="Digite seu CPF ou CNPJ"
            />
          </div>

          <div className={styles.formGroup}>
            <label>Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite sua senha"
            />
          </div>

          <div className={styles.rowBetween}>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Lembrar-me
            </label>

            <button type="button" className={styles.link}>
              Esqueci a senha
            </button>
          </div>

          <button type="submit" className={styles.button}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
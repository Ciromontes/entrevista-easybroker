import React, { useState } from "react";
import type { SignupPayload, User } from "./types/user";
import { post } from "./apiClient";

// Formulario simple con validación mínima y manejo de estados.
export default function SignupForm(): JSX.Element {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  function validate(payload: SignupPayload): string | null {
    if (!payload.email.includes("@")) return "Email inválido";
    if ((payload.password || "").length < 6) return "Password muy corto (min 6)";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const payload: SignupPayload = { email, password, name };
    const validationError = validate(payload);
    if (validationError) return setError(validationError);

    try {
      setLoading(true);
      // En un ejemplo real esto apuntaría a tu backend. Aquí usamos una URL ficticia.
      const res = await post<User>("/api/signup", payload);
      if (!res.success) {
        setError(res.error ?? "Unknown error");
        return;
      }
      setUser(res.data ?? null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  if (user)
    return (
      <div>
        <h3>¡Cuenta creada!</h3>
        <p>{user.name} — {user.email}</p>
      </div>
    );

  return (
    <form onSubmit={handleSubmit} aria-label="signup-form">
      <div>
        <label htmlFor="name">Nombre</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={loading}>{loading ? "Creando..." : "Crear cuenta"}</button>
    </form>
  );
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createSession,
  deleteSession,
  isDemoAccountConfigured,
  verifyCredentials,
} from "@/lib/auth";

export type LoginState = { error: string };

export async function login(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    email.length > 254 ||
    !email.trim() ||
    !password
  ) {
    return { error: "Informe seu e-mail e sua senha para continuar." };
  }

  if (!isDemoAccountConfigured()) {
    return { error: "O acesso de demonstração ainda não foi configurado." };
  }

  if (!(await verifyCredentials(email, password))) {
    return { error: "E-mail ou senha incorretos. Confira os dados e tente novamente." };
  }

  await createSession();
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  revalidatePath("/", "layout");
  redirect("/login");
}

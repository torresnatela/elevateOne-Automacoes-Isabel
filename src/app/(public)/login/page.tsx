import Image from "next/image";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/server/lib/current-user";
import { LoginForm } from "@/views/components/LoginForm";

export const metadata = { title: "Entrar | IGF" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  if (await getCurrentUser()) redirect("/dashboard");
  const { next } = await searchParams;

  return (
    <div className="entrar">
      <aside className="entrar-painel">
        <Image
          className="entrar-logo"
          src="/logo-igf-branco.png"
          alt="IGF Contabilidade e Fiscalidade"
          width={120}
          height={120}
          priority
        />
        <div className="entrar-lema">
          <h2>A sua equipa digital, ao serviço do escritório.</h2>
          <p>
            Faturas lidas, emails de clientes organizados e dúvidas fiscais respondidas, num só
            lugar.
          </p>
        </div>
      </aside>
      <main className="entrar-principal">
        <div className="centro-coluna">
          <div className="pagina-cabeca">
            <h1 className="titulo">Entrar</h1>
            <p className="descricao">Automações IGF</p>
          </div>
          <LoginForm next={next} />
          <p className="centro-pe">
            Acesso reservado à equipa. Se perdeu a senha, peça ao administrador que a reponha.
          </p>
        </div>
      </main>
    </div>
  );
}

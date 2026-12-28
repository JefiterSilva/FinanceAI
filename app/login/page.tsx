import Image from "next/image";
import { Button } from "../components/ui/button";
import { LogInIcon } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const LoginPage = async () => {
  const { userId } = await auth();
  if (userId) {
    redirect("/");
  }

  return (
    <div className="grid h-screen w-full grid-cols-1 md:grid-cols-2">
      <div className="mx-auto flex h-full max-w-[550px] flex-col justify-center p-8 md:p-24">
        <Image
          src="/logo.svg"
          alt="Finance AI"
          width={130}
          height={39}
          className="mb-8"
        />
        <h1 className="mb-3 text-3xl font-bold md:text-4xl">Bem vindo</h1>
        <p className="md:text-md mb-8 text-base text-muted-foreground">
          A Finance AI é uma plataforma de gestão financeira que utiliza IA para
          monitorar suas movimentações, e oferecer insights personalizados,
          facilitando o controle do seu orçamento.
        </p>
        <SignInButton>
          <Button variant="outline" className="w-full">
            <LogInIcon className="mr-2 h-4 w-4" />
            Fazer login ou criar conta
          </Button>
        </SignInButton>
      </div>
      <div className="relative h-full w-full">
        <Image
          src="/login.png"
          alt="Faça login para continuar"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default LoginPage;

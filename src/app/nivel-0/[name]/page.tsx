import { MeuNome } from "@/app/components/MeuNome";
import { Hobbies } from "@/app/components/Hobbies";
import { Imagem } from "@/app/components/Imagem";
import Link from "next/link";

type PageProps = {
  params: Promise<{
    name: string;
  }>
}

const Page = async ({ params }: PageProps) => {
  const { name } = await params;

  console.log("Hello, World!");

  return (
<div className="p-4 grid gap-y-4">
  <MeuNome name={name} age={23} birthDate={new Date(2003, 6, 5)} />
  <Hobbies />

  <div>
  <p>Gosto de: </p>
  <Imagem />
  </div>

  <Link className="underline" href="/nivel-0/">
   Voltar
  </Link>

</div>
);
};

export default Page;
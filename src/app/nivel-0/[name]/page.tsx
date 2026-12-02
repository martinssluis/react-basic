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

  return (
<div>
  <MeuNome name={name} age={23} birthDate={new Date(2003, 6, 5)} />
  <Hobbies />
  Gosto de:
  <Imagem />
  
  <Link className="underline" href="/nivel-0/">
   Voltar
  </Link>

</div>
);
};

export default Page;
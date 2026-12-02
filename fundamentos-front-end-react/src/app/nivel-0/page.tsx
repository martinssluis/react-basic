import { MeuNome } from "@/app/components/MeuNome";
import { Hobbies } from "../components/Hobbies";
import { Imagem } from "../components/Imagem";
// export default function Page() {
//   return <div>Page1</div>;
// }

// const Page = () => {
//   return <div>Page2</div>;
// };

const Page = () => (
<div>
  <MeuNome name={"Luis"} age={23} birthDate={new Date(2003, 6, 5)} />
  <Hobbies />
  Gosto de:
  <Imagem />
</div>
);

export default Page;
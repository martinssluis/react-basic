import { AuthProvider } from "@/context/aula-4/Auth-Context";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <div className="min-h-screen p-4 flex items-center justify-center">
        {children}
      </div>
    </AuthProvider>
  );
}

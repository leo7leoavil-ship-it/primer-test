export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-50">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold text-emerald-700">
          Sistema de Atención Nutricional - Calpulalpan
        </h1>
      </div>
      <p className="mt-4 text-gray-600">
        Arquitectura Base: Next.js + Vercel + GitHub (Prueba de Concepto)
      </p>
      <div className="mt-8 p-4 border border-emerald-200 rounded-lg bg-white shadow-sm">
        <span className="text-emerald-600 font-semibold">Estado del Sistema:</span> Operativo 🚀
      </div>
    </main>
  );
}
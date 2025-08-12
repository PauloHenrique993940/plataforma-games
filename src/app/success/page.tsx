import React from "react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen p-6 bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow text-center max-w-lg">
        <h1 className="text-2xl font-bold mb-3">Compra realizada com sucesso 🎉</h1>
        <p className="mb-6">Obrigado pela compra! Em breve você receberá as instruções de entrega.</p>
        <Link href="/" className="bg-blue-600 text-white px-4 py-2 rounded">Voltar à loja</Link>
      </div>
    </main>
  );
}

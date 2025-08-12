"use client";
import React, { useState } from "react";

export default function PaymentForm({
  total,
  onSuccess,
}: {
  total: number;
  onSuccess: () => void;
}) {
  const [method, setMethod] = useState("pix");
  const [name, setName] = useState("");

  function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setTimeout(() => {
      onSuccess();
    }, 900);
  }

  return (
    <form onSubmit={handlePay} className="space-y-3">
      <div>
        <label className="block text-sm">Nome no pedido</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm">Meio de pagamento</label>
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="w-full border rounded px-3 py-2"
        >
          <option value="pix">PIX</option>
          <option value="card">Cartão</option>
          <option value="boleto">Boleto</option>
        </select>
      </div>

      <div className="flex items-center justify-between">
        <div className="font-semibold">Total:</div>
        <div className="font-bold">R$ {total.toFixed(2)}</div>
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Pagar agora
      </button>
    </form>
  );
}

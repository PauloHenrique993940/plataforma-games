"use client";
import React from "react";

export default function DeliveryOptions({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm mb-2">Forma de entrega</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded px-3 py-2"
      >
        <option value="digital">Entrega Digital (chave/download)</option>
        <option value="fisica">Entrega Física (envio postal)</option>
        <option value="retirada">Retirada em loja</option>
      </select>
    </div>
  );
}

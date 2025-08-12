"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useGamesStore } from "../store/useGamesStore";
import PaymentForm from "../components/PaymentForm";
import DeliveryOptions from "../components/DeliveryOptions";

export default function CheckoutPage() {
  const { cart, clearCart } = useGamesStore();
  const router = useRouter();
  const total = cart.reduce((s, i) => s + i.price, 0);
  const [delivery, setDelivery] = React.useState("digital");

  function handleSuccess() {
    clearCart();
    router.push("/success");
  }

  return (
    <main className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Seu carrinho está vazio.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-3">Itens</h2>
            <ul className="space-y-2">
              {cart.map((c)=>(
                <li key={c.id} className="flex justify-between">
                  <div>
                    <div className="font-medium">{c.title}</div>
                    <div className="text-sm text-gray-500">{c.genre}</div>
                  </div>
                  <div>R$ {c.price.toFixed(2)}</div>
                </li>
              ))}
            </ul>
            <div className="border-t pt-3 mt-3 flex justify-between font-bold">
              <div>Total</div>
              <div>R$ {total.toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow space-y-4">
            <DeliveryOptions value={delivery} onChange={setDelivery} />
            <PaymentForm total={total} onSuccess={handleSuccess} />
            <div className="text-sm text-gray-500">
              Forma de entrega selecionada: <strong>{delivery}</strong>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

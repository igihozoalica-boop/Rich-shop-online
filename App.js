import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const productsSeed = [
  { id: 1, name: { en: "Classic T‑Shirt", rw: "T‑Shirt isanzwe", fr: "T‑Shirt Classique" }, price: 15000, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
  { id: 2, name: { en: "Blue Jeans", rw: "Ipantaro ya Jeans", fr: "Jean Bleu" }, price: 25000, img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246" },
  { id: 3, name: { en: "Sneakers", rw: "Inkweto za Sneakers", fr: "Baskets" }, price: 30000, img: "https://images.unsplash.com/photo-1519741497674-611481863552" },
  { id: 4, name: { en: "Hoodie", rw: "Hoodie", fr: "Sweat à capuche" }, price: 28000, img: "https://images.unsplash.com/photo-1520975922284-9f6b0e6d7d4b" },
];

const labels = {
  en: { title: "Rich Fashion", cart: "Cart", buy: "Pay after MoMo", empty: "Your cart is empty", name: "Your Name", phone: "Your Phone" },
  rw: { title: "Rich Fashion", cart: "Igare ry'ibyo uguze", buy: "Banza wishyure kuri MoMo", empty: "Nta kintu kirimo", name: "Amazina yawe", phone: "Telefoni yawe" },
  fr: { title: "Rich Fashion", cart: "Panier", buy: "Payer après MoMo", empty: "Votre panier est vide", name: "Votre Nom", phone: "Votre Téléphone" },
};

export default function RichFashionShop() {
  const [lang, setLang] = useState("rw");
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const addToCart = (p) => setCart([...cart, p]);
  const total = cart.reduce((s, p) => s + p.price, 0);

  const momoNumber = "0791418721";
  const whatsappLink = `https://wa.me/25${momoNumber}?text=Muraho%20Rich%20Fashion,%20maze%20kwishyura%20MoMo.%20Amazina:%20${customerName}%20Telefoni:%20${customerPhone}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-yellow-700">{labels[lang].title}</h1>
        <div className="flex gap-2">
          <Button onClick={() => setLang("rw")}>RW</Button>
          <Button onClick={() => setLang("en")}>EN</Button>
          <Button onClick={() => setLang("fr")}>FR</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {productsSeed.map((p) => (
          <Card key={p.id} className="rounded-2xl shadow-lg border border-yellow-100">
            <img src={p.img} alt="" className="h-48 w-full object-cover rounded-t-2xl" />
            <CardContent className="p-4">
              <h2 className="font-semibold mb-2">{p.name[lang]}</h2>
              <p className="mb-2 text-yellow-700 font-bold">{p.price.toLocaleString()} RWF</p>
              <Button onClick={() => addToCart(p)} className="w-full bg-yellow-600 hover:bg-yellow-700">Add to cart</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-3 text-yellow-700">{labels[lang].cart}</h2>
        {cart.length === 0 ? (
          <p>{labels[lang].empty}</p>
        ) : (
          <div className="space-y-2">
            {cart.map((p, i) => (
              <div key={i} className="flex justify-between bg-white p-3 rounded shadow">
                <span>{p.name[lang]}</span>
                <span>{p.price.toLocaleString()} RWF</span>
              </div>
            ))}
            <div className="font-bold text-right mt-2">Total: {total.toLocaleString()} RWF</div>

            <div className="bg-white p-4 rounded shadow mt-4 space-y-3">
              <input
                type="text"
                placeholder={labels[lang].name}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder={labels[lang].phone}
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full border p-2 rounded"
              />

              <p className="text-sm">MoMo: {momoNumber}</p>

              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-green-600 hover:bg-green-700">WhatsApp After Payment</Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

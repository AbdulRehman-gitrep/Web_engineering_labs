import React, { useContext, useMemo, useState } from "react";

import Card from "../../components/card";
import Button from "../../components/Button";
import Input from "../../components/input";
import FieldError from "../../components/FieldError";
import Toast from "../../components/Toast";

import { CartContext } from "./Ecommerce";
import { isValidName } from "../../utils/validator";

export default function EcommerceCheckout() {
  const { cart, total, clearCart } = useContext(CartContext);

  const [form, setForm] = useState({ name: "", address: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const canSubmit = useMemo(() => cart.length > 0, [cart.length]);

  const validate = () => {
    const e = {};
    if (!isValidName(form.name, 3)) e.name = "Name must be at least 3 characters.";
    if (String(form.address).trim().length < 8) e.address = "Address must be at least 8 characters.";
    if (cart.length === 0) e.cart = "Cart is empty.";
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    setMessage("");

    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const order = {
      customer: { name: form.name.trim(), address: form.address.trim() },
      items: cart,
      total,
      createdAt: new Date().toISOString()
    };

    console.log("ORDER SUBMITTED:", order);

    clearCart();
    setForm({ name: "", address: "" });
    setMessage("Order submitted. Check console for details.");
  };

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg font-semibold">Checkout</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Simple validated form. Submitting logs the order to console.
        </p>
      </Card>

      <Card>
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          <div>
            <Input
              label="Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <FieldError message={errors.name} />
          </div>

          <div>
            <Input
              label="Address"
              value={form.address}
              onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
              placeholder="House / Street / City"
              autoComplete="street-address"
            />
            <FieldError message={errors.address} />
          </div>

          <div className="md:col-span-2">
            <FieldError message={errors.cart} />
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Total to pay: <span className="font-semibold">\${total.toFixed(2)}</span>
            </div>
            <Button type="submit" disabled={!canSubmit}>
              Submit Order
            </Button>
          </div>
        </form>

        <div className="mt-4">
          <Toast variant="success" message={message} />
        </div>
      </Card>
    </div>
  );
}
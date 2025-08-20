import React, { useEffect, useState } from "react";

const DEFAULTS = [
  "بانيه","بانيه شاورمة","بانيه استربس","بانيه جوردن بلو","شيش",
  "فراخ ابيض","فراخ بلدي","حمام","ارانب","بط ابيض","بط بلدي","وز",
  "رومي","كبد وقوانص","اجنحة","اوراك","دبوس","كبد صافي"
];

export default function ProductForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", price: "", qty: "" });

  // استقبال prefill عند تعديل منتج
  useEffect(() => {
    const handler = (e) => setForm({
      name: e.detail.name,
      price: e.detail.price,
      qty: e.detail.qty
    });
    window.addEventListener("prefill-product", handler);
    return () => window.removeEventListener("prefill-product", handler);
  }, []);

  const add = () => {
    if (!form.name || !form.price || !form.qty) {
      alert("أدخل بيانات المنتج كاملة");
      return;
    }
    const price = parseFloat(form.price);
    const qty = parseFloat(form.qty);
    if (isNaN(price) || isNaN(qty) || price <= 0 || qty <= 0) {
      alert("سعر/كمية غير صحيحة");
      return;
    }
    onAdd({ name: form.name, price, qty });
    setForm({ name: "", price: "", qty: "" });
  };

  return (
    <div className="card p-3 mb-3">
      <h5 className="mb-3">إضافة منتج</h5>
      <div className="row g-2">
        <div className="col-md-4">
          <label className="form-label">اسم المنتج</label>
          <input
            list="productList"
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="اختر أو اكتب اسم المنتج"
          />
          <datalist id="productList">
            {DEFAULTS.map((d) => <option key={d} value={d} />)}
          </datalist>
        </div>
        <div className="col-md-4">
          <label className="form-label">السعر</label>
          <input
            type="number"
            className="form-control"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            placeholder="أدخل السعر"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">الكمية</label>
          <input
            type="number"
            className="form-control"
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: e.target.value })}
            placeholder="أدخل الكمية"
          />
        </div>
      </div>
      <div className="actions mt-3">
        <button className="btn btn-primary" onClick={add}>إضافة المنتج</button>
      </div>
    </div>
  );
}



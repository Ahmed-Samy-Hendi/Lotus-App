import React, { useEffect, useMemo, useState } from "react";
import TopNavbar from "./components/TopNavbar";
import CustomerForm from "./components/CustomerForm";
import ProductForm from "./components/ProductForm";
import InvoiceTable from "./components/InvoiceTable";
import InvoiceHistory from "./components/InvoiceHistory";
import DeliveryStats from "./components/DeliveryStats";
import { printInvoiceWindow } from "./utils/printInvoice";

export default function App() {
  // الحالة الرئيسية
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [delivery, setDelivery] = useState("");
  const [products, setProducts] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // 🆕 سلة المحذوفات
  const [deletedInvoices, setDeletedInvoices] = useState([]);
  const [showDeleted, setShowDeleted] = useState(false);

  // 🆕 إظهار/إخفاء الفواتير
  const [showInvoices, setShowInvoices] = useState(true);

  // بحث
  const [query, setQuery] = useState("");
  const filteredInvoices = useMemo(() => {
    if (!query.trim()) return invoices;
    const q = query.toLowerCase();
    return invoices.filter(
      (inv) =>
        inv.customer.name.toLowerCase().includes(q) ||
        inv.customer.phone.toLowerCase().includes(q) ||
        inv.delivery.toLowerCase().includes(q)
    );
  }, [invoices, query]);

  // إجمالي المنتجات الحالية
  const currentTotal = useMemo(
    () => products.reduce((s, p) => s + p.price * p.qty, 0),
    [products]
  );

  // تحميل/حفظ localStorage
  useEffect(() => {
    const stored = localStorage.getItem("invoices");
    const deleted = localStorage.getItem("deletedInvoices");
    if (stored) setInvoices(JSON.parse(stored));
    if (deleted) setDeletedInvoices(JSON.parse(deleted));
  }, []);
  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);
  useEffect(() => {
    localStorage.setItem("deletedInvoices", JSON.stringify(deletedInvoices));
  }, [deletedInvoices]);

  // إضافة منتج
  const addProduct = (prod) => setProducts((prev) => [...prev, prod]);

  // حذف منتج
  const deleteProduct = (index) =>
    setProducts((prev) => prev.filter((_, i) => i !== index));

  // تعديل منتج
  const editProduct = (index) => {
    const p = products[index];
    setProducts((prev) => prev.filter((_, i) => i !== index));
    window.dispatchEvent(new CustomEvent("prefill-product", { detail: p }));
  };

  // إنشاء/تحديث فاتورة
  const handleSaveInvoice = () => {
    if (!customer.name || !customer.phone || !customer.address || !delivery) {
      alert("⚠️ أدخل بيانات العميل والدليفري كاملة.");
      return;
    }
    if (products.length === 0) {
      alert("⚠️ أضف منتج واحد على الأقل.");
      return;
    }
    const invoice = {
      id: editingId ?? Date.now(),
      customer: { ...customer },
      delivery,
      products: [...products],
      total: currentTotal,
      date: new Date().toLocaleString(),
    };

    setInvoices((prev) => {
      if (editingId) {
        return prev.map((inv) => (inv.id === editingId ? invoice : inv));
      }
      return [...prev, invoice];
    });

    setCustomer({ name: "", phone: "", address: "" });
    setDelivery("");
    setProducts([]);
    setEditingId(null);
  };

  // تحميل فاتورة للتعديل
  const loadForEdit = (id) => {
    const inv = invoices.find((x) => x.id === id);
    if (!inv) return;
    if (editingId && editingId !== id) {
      if (!window.confirm("هناك فاتورة قيد التعديل بالفعل. استبدالها؟")) return;
    }
    setCustomer({ ...inv.customer });
    setDelivery(inv.delivery);
    setProducts([...inv.products]);
    setEditingId(inv.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // حذف فاتورة (تنقل للسلة)
  const deleteInvoice = (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذه الفاتورة؟")) return;
    const inv = invoices.find((x) => x.id === id);
    if (inv) setDeletedInvoices((prev) => [...prev, inv]);
    setInvoices((prev) => prev.filter((x) => x.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setProducts([]);
      setCustomer({ name: "", phone: "", address: "" });
      setDelivery("");
    }
  };

  // حذف الكل (ينقل الكل للسلة)
  const deleteAllInvoices = () => {
    if (!window.confirm("هل تريد حذف جميع الفواتير؟")) return;
    setDeletedInvoices((prev) => [...prev, ...invoices]);
    setInvoices([]);
    setEditingId(null);
    setProducts([]);
  };

  // 🆕 ترجيع فاتورة من السلة
  const restoreInvoice = (id) => {
    const inv = deletedInvoices.find((x) => x.id === id);
    if (!inv) return;
    setInvoices((prev) => [...prev, inv]);
    setDeletedInvoices((prev) => prev.filter((x) => x.id !== id));
  };

  // 🆕 تفريغ السلة
  const clearDeleted = () => {
    if (!window.confirm("⚠️ هل تريد تفريغ سلة الفواتير نهائياً؟")) return;
    setDeletedInvoices([]);
  };

  // طباعة
  const printOne = (id) => {
    const inv = invoices.find((x) => x.id === id);
    if (inv) printInvoiceWindow(inv);
  };

  // إحصائيات الدليفري
  const deliveryStats = useMemo(() => {
    const acc = {};
    for (const inv of invoices) {
      if (!acc[inv.delivery]) acc[inv.delivery] = { count: 0, total: 0 };
      acc[inv.delivery].count += 1;
      acc[inv.delivery].total += inv.total;
    }
    return acc;
  }, [invoices]);

  return (
    <>
      <TopNavbar />
      <div className="container container-custom py-4">
        <h2 className="text-center mb-4">برنامج إدارة الفواتير</h2>

        {/* نموذج العميل + الدليفري + حفظ الفاتورة */}
        <CustomerForm
          customer={customer}
          setCustomer={setCustomer}
          delivery={delivery}
          setDelivery={setDelivery}
          onSave={handleSaveInvoice}
          isEditing={!!editingId}
          currentTotal={currentTotal}
        />

        {/* المنتجات */}
        <ProductForm onAdd={addProduct} />
        <InvoiceTable
          products={products}
          onDelete={deleteProduct}
          onEdit={editProduct}
          total={currentTotal}
        />

        {/* البحث */}
        <div className="card p-3 my-3">
          <h5 className="mb-3">بحث عن الفواتير</h5>
          <div className="row g-2 align-items-center">
            <div className="col-md-9">
              <input
                className="form-control"
                placeholder="ابحث باسم العميل أو رقم الهاتف أو اسم الدليفري"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="col-md-3 text-md-end">
              <span className="badge bg-primary badge-pill">
                عدد النتائج: {filteredInvoices.length}
              </span>
            </div>
          </div>
        </div>

        {/* 🆕 أزرار التحكم */}
        <div className="text-center my-3 d-flex gap-2 justify-content-center">
          <button
            className="btn btn-primary"
            onClick={() => setShowInvoices((p) => !p)}
          >
            {showInvoices ? "إخفاء الفواتير" : "إظهار الفواتير"}
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => setShowDeleted((p) => !p)}
          >
            {showDeleted ? "إخفاء سلة الفواتير" : "إظهار سلة الفواتير"}
          </button>
        </div>

        {/* السجل */}
        {showInvoices && (
          <InvoiceHistory
            invoices={filteredInvoices}
            onEdit={loadForEdit}
            onDelete={deleteInvoice}
            onDeleteAll={deleteAllInvoices}
            onPrint={printOne}
          />
        )}

        {/* إحصائيات الدليفري */}
        <DeliveryStats stats={deliveryStats} />

        {/* سلة الفواتير */}
        {showDeleted && (
          <div className="card p-3 mt-3">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-2">
              <h5>سلة الفواتير المحذوفة</h5>
              {deletedInvoices.length > 0 && (
                <button className="btn btn-danger btn-sm mt-2 mt-md-0" onClick={clearDeleted}>
                  🗑️ تفريغ السلة
                </button>
              )}
            </div>
            {deletedInvoices.length === 0 ? (
              <p className="text-muted">لا توجد فواتير محذوفة</p>
            ) : (
              <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>اسم العميل</th>
                    <th>رقم الهاتف</th>
                    <th>الإجمالي</th>
                    <th>إجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {deletedInvoices.map((inv) => (
                    <tr key={inv.id}>
                      <td>{inv.customer.name}</td>
                      <td>{inv.customer.phone}</td>
                      <td>{inv.total}</td>
                      
                      <td>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => restoreInvoice(inv.id)}
                        >
                          ↩️ استرجاع
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

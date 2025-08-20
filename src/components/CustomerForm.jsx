import React from "react";

export default function CustomerForm({
  customer,
  setCustomer,
  delivery,
  setDelivery,
  onSave,
  isEditing,
  currentTotal,
}) {
  return (
    <div className="card p-3 mb-3">
      <h5 className="mb-3">بيانات العميل</h5>
      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label">اسم العميل</label>
          <input
            className="form-control"
            value={customer.name}
            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
            placeholder="أدخل اسم العميل"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">رقم الهاتف</label>
          <input
            type="tel"
            className="form-control text-end"
            value={customer.phone}
            onChange={(e) =>
              setCustomer({ ...customer, phone: e.target.value })
            }
            placeholder="أدخل رقم الهاتف"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">العنوان</label>
          <input
            className="form-control"
            value={customer.address}
            onChange={(e) =>
              setCustomer({ ...customer, address: e.target.value })
            }
            placeholder="أدخل العنوان"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">اسم الدليفري</label>
          <input
            className="form-control"
            value={delivery}
            onChange={(e) => setDelivery(e.target.value)}
            placeholder="أدخل اسم الدليفري"
          />
        </div>
        <div className="col-md-6 d-flex align-items-end justify-content-md-end">
          <button className="btn btn-success w-100 w-md-auto" onClick={onSave}>
            {isEditing ? "تحديث الفاتورة" : "إنشاء فاتورة جديدة"}
          </button>
        </div>
      </div>

      <div className="mt-3 text-muted">
        <small>الإجمالي الحالي للمنتجات: <strong>{currentTotal.toFixed(2)}</strong></small>
      </div>
    </div>
  );
}




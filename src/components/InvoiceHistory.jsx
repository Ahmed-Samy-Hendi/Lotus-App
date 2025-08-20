import React from "react";

export default function InvoiceHistory({
  invoices,
  onEdit,
  onDelete,
  onDeleteAll,
  onPrint,
}) {
  return (
    <div className="card p-3 mb-3">
      <div className="d-flex align-items-center justify-content-between">
        <h5 className="mb-3">سجل الفواتير</h5>
        {invoices.length > 0 && (
          <button className="btn btn-outline-danger btn-sm" onClick={onDeleteAll}>
            حذف جميع الفواتير
          </button>
        )}
      </div>

      {invoices.length === 0 ? (
        <p className="text-muted">لا توجد فواتير محفوظة.</p>
      ) : (
        <div className="row g-3">
          {invoices.map((inv) => (
            <div key={inv.id} className="col-12">
              <div className="invoice-card card p-3">
                <div className="row g-2">
                  <div className="col-md-3">
                    <strong>العميل:</strong> {inv.customer.name}
                    <br />
                    <small>📞 {inv.customer.phone}</small>
                    <br />
                    <small>🏠 {inv.customer.address}</small>
                  </div>
                  <div className="col-md-3">
                    <strong>الدليفري:</strong> {inv.delivery}
                    <br />
                    <small>⏰ {inv.date}</small>
                  </div>
                  <div className="col-md-3">
                    <strong>الإجمالي:</strong> {inv.total.toFixed(2)}
                    <br />
                    <small>عدد المنتجات: {inv.products.length}</small>
                  </div>
                  <div className="col-md-3 d-flex gap-2 justify-content-md-end">
                    <button className="btn btn-sm btn-secondary" onClick={() => onPrint(inv.id)}>طباعة</button>
                    <button className="btn btn-sm btn-success" onClick={() => onEdit(inv.id)}>تعديل</button>
                    <button className="btn btn-sm btn-danger" onClick={() => onDelete(inv.id)}>حذف</button>
                  </div>
                </div>
                {/* معاينة سريعة للمنتجات */}
                <div className="table-responsive mt-2">
                  <table className="table table-sm table-bordered mb-0">
                    <thead>
                      <tr>
                        <th>المنتج</th>
                        <th>السعر</th>
                        <th>الكمية</th>
                        <th>الإجمالي</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inv.products.map((p, i) => (
                        <tr key={i}>
                          <td>{p.name}</td>
                          <td>{p.price.toFixed(2)}</td>
                          <td>{p.qty}</td>
                          <td>{(p.price * p.qty).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


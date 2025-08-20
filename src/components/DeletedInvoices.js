import React from "react";

export default function DeletedInvoices({ deletedInvoices, onRestore, onDeleteForever }) {
  if (deletedInvoices.length === 0) return null;
  return (
    <div className="card p-3 mb-3 border-danger">
      <h5 className="mb-3 text-danger">🗑️ سلة الفواتير المحذوفة</h5>
      <div className="table-responsive">
        <table className="table table-bordered table-sm">
          <thead>
            <tr>
              <th>العميل</th>
              <th>الدليفري</th>
              <th>الإجمالي</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {deletedInvoices.map((inv) => (
              <tr key={inv.id}>
                <td>{inv.customer.name}</td>
                <td>{inv.delivery}</td>
                <td>{inv.total.toFixed(2)}</td>
                <td>
                  <div className="d-flex gap-2 justify-content-center">
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => onRestore(inv.id)}
                    >
                      استرجاع
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => onDeleteForever(inv.id)}
                    >
                      مسح نهائي
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

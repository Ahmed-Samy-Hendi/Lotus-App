import React from "react";

export default function InvoiceTable({ products, onDelete, onEdit, total }) {
  return (
    <div className="card p-3 mb-3">
      <h5 className="mb-3">جدول المنتجات</h5>
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>المنتج</th>
              <th>السعر</th>
              <th>الكمية</th>
              <th>الإجمالي</th>
              <th>إجراء</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr><td colSpan="5">لا توجد منتجات مضافة.</td></tr>
            ) : (
              products.map((p, i) => (
                <tr key={i}>
                  <td>{p.name}</td>
                  <td>{p.price.toFixed(2)}</td>
                  <td>{p.qty}</td>
                  <td>{(p.price * p.qty).toFixed(2)}</td>
                  <td>
                    <div className="d-flex gap-2 justify-content-center">
                      <button className="btn btn-sm btn-success" onClick={() => onEdit(i)}>تعديل</button>
                      <button className="btn btn-sm btn-danger" onClick={() => onDelete(i)}>حذف</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3"><strong>الإجمالي الكلي:</strong></td>
              <td colSpan="2"><strong>{total.toFixed(2)}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}




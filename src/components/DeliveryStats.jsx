import React from "react";

export default function DeliveryStats({ stats }) {
  const entries = Object.entries(stats); // [ [name, {count,total}], ... ]
  if (entries.length === 0) return null;

  const grandTotal = entries.reduce((s, [, v]) => s + v.total, 0);
  const grandCount = entries.reduce((s, [, v]) => s + v.count, 0);

  return (
    <div className="card p-3 mb-4 stat-card">
      <h5 className="mb-3">📊 إحصائيات الدليفري</h5>
      <div className="table-responsive">
        <table className="table table-bordered mb-0">
          <thead>
            <tr>
              <th>اسم الدليفري</th>
              <th>عدد الفواتير</th>
              <th>إجمالي القيمة</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(([name, v]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{v.count}</td>
                <td>{v.total.toFixed(2)}</td>
              </tr>
            ))}
            <tr className="table-light">
              <td><strong>الإجمالي</strong></td>
              <td><strong>{grandCount}</strong></td>
              <td><strong>{grandTotal.toFixed(2)}</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function printInvoiceWindow(inv) {
  const html = `
  <html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <title>فاتورة</title>
    <style>
      body { direction: rtl; font-family: Arial, sans-serif; padding:16px; }
      h1,h2 { text-align:center; }
      table { width:100%; border-collapse: collapse; margin-top:10px; }
      th, td { border: 1px solid #000; padding: 8px; text-align: center; }
      th { background:#0056b3; color:#fff; }
      .header { margin-bottom: 10px; }
      .left { text-align:left; }
    </style>
  </head>
  <body>
    <h1>🐔 طيور اللوتس 🐔</h1>
    <h2>فاتورة 📝</h2>

    <div class="header">
      <p>اسم العميل: ${inv.customer.name}</p>
      <p>رقم الهاتف: ${inv.customer.phone}</p>
      <p>العنوان: ${inv.customer.address}</p>
      <p>الدليفري: ${inv.delivery}</p>
      <p>التاريخ: ${inv.date}</p>
    </div>

    <table>
      <thead>
        <tr>
          <th>اسم المنتج</th>
          <th>السعر</th>
          <th>الكمية</th>
          <th>الإجمالي</th>
        </tr>
      </thead>
      <tbody>
        ${inv.products
          .map(
            (p) => `
            <tr>
              <td>${p.name}</td>
              <td>${p.price.toFixed(2)}</td>
              <td>${p.qty}</td>
              <td>${(p.price * p.qty).toFixed(2)}</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
    <h3>الإجمالي الكلي: ${inv.total.toFixed(2)} جنيه</h3>

    <div>
      <p class="left">للإستفسار اتصل بنا: 01010149753 - 01147813899 📞</p>
    </div>
    <script>window.print()</script>
  </body>
  </html>
  `;

  const w = window.open("", "_blank");
  w.document.write(html);
  w.document.close();
}

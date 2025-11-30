import React from "react";
import { useSelector } from "react-redux";

export default function Yetkazilganlar() {
  // Redux'dan applications olish
  const applications = useSelector((state) => state.todoList.applications);

  // faqat Yetkazildi bo'lganlarini filterlash
  const delivered = applications.filter(
    (item) => item.status === "Yetkazildi"
  );

  return (
    <div className="p-3">
      <h4>📦 Yetkazilgan arizalar</h4>
      <p>Bu jadvalda faqat yetkazilgan arizalar ko‘rsatiladi</p>

      <table className="table table-bordered table-striped">
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>To‘liq ism</th>
            <th>Telfon raqam</th>
            <th>Taom nomi</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {delivered.length > 0 ? (
            delivered.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.phone}</td>
                <td>{item.product}</td>
                <td>
                  <span className="badge bg-success">{item.status}</span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center text-muted">
                Hozircha yetkazilgan arizalar yo‘q
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

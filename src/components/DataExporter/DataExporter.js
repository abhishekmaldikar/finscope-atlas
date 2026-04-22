import jsPDF from "jspdf";
import styles from "./DataExporter.module.scss";

export default function DataExporter({ data }) {
  const exportCSV = () => {
  const header = "Year,Value\n";

  const rows = data
    .map(d => `${d.year},${d.value}`)
    .join("\n");

  const csvContent = header + rows;

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "data.csv";
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

  const exportPDF = () => {
    const doc = new jsPDF();
    data.forEach((d, i) => {
      doc.text(`${d.year}: ${d.value}`, 10, 10 + i * 10);
    });
    doc.save("data.pdf");
  };

  return (
    <div className={styles.container}>
      <button className={styles.button} onClick={exportCSV}>
        CSV
      </button>
      <button className={styles.button} onClick={exportPDF}>
        PDF
      </button>
    </div>
  );
}
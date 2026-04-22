"use client";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchCompanyData } from "../../features/company/companySlice";
import { companies } from "../../utils/companyList";
import styles from "./EntityFinder.module.scss";

export default function EntityFinder() {
  const dispatch = useDispatch();
  const selectedCompany = useSelector((state) => state.company.selectedCompany);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!selectedCompany && companies.length > 0) {
      dispatch(fetchCompanyData(companies[0].cik));
    }
  }, [dispatch, selectedCompany]);

  const handleClick = (cik) => {
    dispatch(fetchCompanyData(cik));
    setOpen(false);
  };

  return (
    <div className={styles.container}>
      
      {/* 🔥 MOBILE HEADER */}
      <div className={styles.mobileHeader}>
        <button
          className={styles.burger}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <span className={styles.selected}>
          {
            companies.find((c) => c.cik === selectedCompany)?.name ||
            "Select Company"
          }
        </span>
      </div>

      <h3 className={styles.title}>Select Company</h3>

      {/* 🔥 OVERLAY (click outside to close) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.3)",
            zIndex: 999,
          }}
        />
      )}

      {/* 🔥 SLIDE DRAWER */}
      <div className={`${styles.list} ${open ? styles.show : ""}`}>
        {companies.map((c) => (
          <button
            key={c.cik}
            className={`${styles.button} ${
              selectedCompany === c.cik ? styles.active : ""
            }`}
            onClick={() => handleClick(c.cik)}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
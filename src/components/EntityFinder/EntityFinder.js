"use client";
import { useDispatch } from "react-redux";
import { fetchCompanyData } from "../../features/company/companySlice";
import { companies } from "../../utils/companyList";
import styles from "./EntityFinder.module.scss";

export default function EntityFinder() {
  const dispatch = useDispatch();

  return (
    <div className={styles.container}>
      <h3>Select Company</h3>

      {companies.map((c) => (
        <button
          key={c.cik}
          className={styles.button}
          onClick={() => dispatch(fetchCompanyData(c.cik))}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
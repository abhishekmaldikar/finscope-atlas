"use client";

import { useState } from "react";
import axios from "axios";
import styles from "./InsightNarrator.module.scss";

export default function InsightNarrator({ data }) {
  const [insight, setInsight] = useState("");
  const [loading, setLoading] = useState(false);

  const generateInsight = async () => {
    try {
      setLoading(true);

      const res = await axios.post("/api/insight", {
        data,
      });

      setInsight(res.data.insight);
    } catch (err) {
      console.error(err);
      setInsight("Failed to generate insight");
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className={styles.card}>
    <h3>AI Insights</h3>

    {!loading && (
      <button 
  className={styles.button} 
  onClick={generateInsight}
>
  Generate Insight
</button>
    )}

    {loading && (
      <div className={styles.shimmerWrapper}>
        <div className={styles.shimmerLine}></div>
        <div className={styles.shimmerLine}></div>
        <div className={styles.shimmerLineShort}></div>
      </div>
    )}

    {!loading && insight && (
      <p className={styles.text}>{insight}</p>
    )}
  </div>
);
}
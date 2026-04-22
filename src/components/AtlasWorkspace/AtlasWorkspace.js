"use client";
import { useSelector } from "react-redux";
import EntityFinder from "../EntityFinder/EntityFinder";
import MetricPanel from "../MetricPanel/MetricPanel";
import TrendCanvasD3 from "../TrendCanvasD3/TrendCanvasD3";
import InsightNarrator from "../InsightNarrator/InsightNarrator";
import DataExporter from "../DataExporter/DataExporter";
import { extractMetric } from "../../utils/extractFinancials";
import styles from "./AtlasWorkspace.module.scss";
import DashboardSkeleton from "../DashboardSkeleton/DashboardSkeleton";

export default function AtlasWorkspace() {
  const { data, loading } = useSelector((s) => s.company);

  if (loading) return <DashboardSkeleton />;
  if (!data) return <EntityFinder />;

  const revenue = extractMetric(data, "Revenues");

  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>FinScope</h2>
        <EntityFinder />
      </aside>

      <main className={styles.main}>
        <div className={styles.header}>
          <h1>Financial Dashboard</h1>
        </div>

        <div className={styles.grid}>
          <MetricPanel title="Revenue" data={revenue} />
          <InsightNarrator data={revenue} />
        </div>

        <div className={styles.chartSection}>
          <TrendCanvasD3 data={revenue} />
        </div>

        <DataExporter data={revenue} />
      </main>
    </div>
  );
}
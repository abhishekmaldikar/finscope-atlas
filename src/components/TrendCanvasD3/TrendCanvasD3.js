"use client";
import { useEffect, useRef } from "react";
import * as d3 from "d3";
import styles from "./TrendCanvasD3.module.scss";

export default function TrendCanvasD3({ data }) {
  const ref = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    d3.select(ref.current).selectAll("*").remove();

    const width = ref.current.clientWidth;
    const height = 300;

    const svg = d3
      .select(ref.current)
      .append("svg")
      .attr("width", "100%")
      .attr("height", height);

    const x = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d.year))
      .range([50, width - 20]);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.value)])
      .range([height - 40, 20]);

    const line = d3
      .line()
      .x((d) => x(d.year))
      .y((d) => y(d.value))
      .curve(d3.curveMonotoneX);

    svg
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#00bcd4")
      .attr("stroke-width", 2)
      .attr("d", line);

    svg
      .selectAll("circle")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", (d) => x(d.year))
      .attr("cy", (d) => y(d.value))
      .attr("r", 4)
      .attr("fill", "#00bcd4");

    svg
      .append("g")
      .attr("transform", `translate(0,${height - 40})`)
      .call(d3.axisBottom(x).tickFormat(d3.format("d")));

    svg
      .append("g")
      .attr("transform", `translate(50,0)`)
      .call(d3.axisLeft(y));
  }, [data]);

  return <div ref={ref} className={styles.chartContainer} />;
}
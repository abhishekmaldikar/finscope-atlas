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
    const height = 340;

    const margin = { top: 20, right: 30, bottom: 60, left: 90 };

    const svg = d3
      .select(ref.current)
      .append("svg")
      .attr("width", "100%")
      .attr("height", height);

    const x = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d.year))
      .range([margin.left, width - margin.right]);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.value)])
      .nice()
      .range([height - margin.bottom, margin.top]);

    svg
      .append("g")
      .attr("class", "grid")
      .attr("transform", `translate(${margin.left},0)`)
      .call(
        d3
          .axisLeft(y)
          .ticks(5)
          .tickSize(-(width - margin.left - margin.right))
          .tickFormat("")
      );

    const line = d3
      .line()
      .x((d) => x(d.year))
      .y((d) => y(d.value))
      .curve(d3.curveMonotoneX);

    const path = svg
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#00bcd4")
      .attr("stroke-width", 3)
      .attr("d", line);

    const totalLength = path.node().getTotalLength();

    path
      .attr("stroke-dasharray", totalLength)
      .attr("stroke-dashoffset", totalLength)
      .transition()
      .duration(1200)
      .ease(d3.easeCubicOut)
      .attr("stroke-dashoffset", 0);

    const dots = svg
      .selectAll("circle")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", (d) => x(d.year))
      .attr("cy", (d) => y(d.value))
      .attr("r", 4)
      .attr("fill", "#00bcd4");

    const tooltip = d3
      .select(ref.current)
      .append("div")
      .attr("class", styles.tooltip)
      .style("opacity", 0);

    dots
      .on("mouseover", function (event, d) {
        d3.select(this).attr("r", 6);

        tooltip
          .style("opacity", 1)
          .html(
            `<strong>${d.year}</strong><br/>$${(d.value / 1e9).toFixed(2)}B`
          );
      })
      .on("mousemove", function (event) {
        tooltip
          .style("left", event.offsetX + 20 + "px")
          .style("top", event.offsetY - 20 + "px");
      })
      .on("mouseleave", function () {
        d3.select(this).attr("r", 4);
        tooltip.style("opacity", 0);
      });

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(Math.min(data.length, 6))
          .tickFormat(d3.format("d"))
      );

    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(
        d3
          .axisLeft(y)
          .ticks(5)
          .tickPadding(10)
          .tickFormat((d) => `$${(d / 1e9).toFixed(0)}B`)
      );

  }, [data]);

  return <div ref={ref} className={styles.chartContainer} />;
}
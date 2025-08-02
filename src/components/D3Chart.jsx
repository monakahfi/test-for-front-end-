import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

const D3Chart = ({ data, isMulti }) => {
  const svgRef = useRef();

  useEffect(() => {
    const width = 400;
    const height = 200;
    const margin = { top: 10, right: 20, bottom: 30, left: 40 };

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // پاکسازی قبلی

    svg.attr("width", width).attr("height", height);

    const x = d3.scaleLinear()
      .domain(d3.extent(data, d => d[0]))
      .range([margin.left, width - margin.right]);

    const allValues = isMulti
      ? data.flatMap(d => d[1].filter(v => v !== null))
      : data.map(d => d[1]).filter(v => v !== null);

    const y = d3.scaleLinear()
      .domain([d3.min(allValues), d3.max(allValues)])
      .range([height - margin.bottom, margin.top]);

    svg.append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    svg.append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(y));

    const lineGen = d3.line()
      .x(d => x(d[0]))
      .y(d => y(d[1]));

    if (!isMulti) {
      const cleanData = data.filter(d => d[1] !== null);
      svg.append("path")
        .datum(cleanData)
        .attr("fill", "none")
        .attr("stroke", "steelblue")
        .attr("stroke-width", 2)
        .attr("d", lineGen);
    } else {
      const colors = ["blue", "green", "red"];
      for (let i = 0; i < 3; i++) {
        const series = data
          .map(d => [d[0], d[1][i]])
          .filter(d => d[1] !== null);

        svg.append("path")
          .datum(series)
          .attr("fill", "none")
          .attr("stroke", colors[i])
          .attr("stroke-width", 2)
          .attr("d", lineGen);
      }
    }
  }, [data, isMulti]);

  return <svg ref={svgRef}></svg>;
};

export default D3Chart;

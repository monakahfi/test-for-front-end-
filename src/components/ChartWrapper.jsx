import React from "react";
import D3Chart from "./D3Chart";

const ChartWrapper = ({ chart }) => {
  const isMulti = Array.isArray(chart.data?.[0]?.[1]);

  return (
    <div style={{ marginBottom: "3rem" }}>
      <h3>{chart.title}</h3>
      <D3Chart data={chart.data} isMulti={isMulti} />
    </div>
  );
};

export default ChartWrapper;

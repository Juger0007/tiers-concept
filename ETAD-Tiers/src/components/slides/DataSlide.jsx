import React, { useState, useEffect, useRef } from "react";
import "./DataSlide.css";

const DataSlide = ({ isActive, config, slideNumber, totalSlides }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const chart1Ref = useRef(null);
  const chart2Ref = useRef(null);

  useEffect(() => {
    if (isActive && config.charts) {
      renderCharts();
    }
  }, [isActive, config]);

  const renderCharts = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Simular carga de datos
      if (config.onLoadData && typeof config.onLoadData === "function") {
        await config.onLoadData();
      }

      // Renderizar gráficas si hay librerías disponibles
      if (config.charts.chart1 && chart1Ref.current) {
        await renderChart(config.charts.chart1, chart1Ref.current, "chart1");
      }

      if (config.charts.chart2 && chart2Ref.current) {
        await renderChart(config.charts.chart2, chart2Ref.current, "chart2");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const renderChart = async (chartConfig, container, chartId) => {
    // Limpiar contenedor
    container.innerHTML = "";

    if (chartConfig.type === "placeholder" || !chartConfig.data) {
      renderPlaceholderChart(container, chartConfig, chartId);
      return;
    }

    // Aquí podrías integrar con librerías como Chart.js, D3, etc.
    // Por ahora renderizamos un gráfico de ejemplo
    renderMockChart(container, chartConfig, chartId);
  };

  const renderPlaceholderChart = (container, chartConfig, chartId) => {
    const placeholder = document.createElement("div");
    placeholder.className = "chart-placeholder";
    placeholder.innerHTML = `
      <div class="placeholder-content">
        <div class="chart-icon">📊</div>
        <h4>${chartConfig.title || `Gráfica ${chartId}`}</h4>
        <p>${chartConfig.description || "Gráfica no disponible"}</p>
      </div>
    `;
    container.appendChild(placeholder);
  };

  const renderMockChart = (container, chartConfig, chartId) => {
    const chartDiv = document.createElement("div");
    chartDiv.className = "mock-chart";

    const title = document.createElement("h4");
    title.className = "chart-title";
    title.textContent = chartConfig.title || `Gráfica ${chartId}`;

    const chartArea = document.createElement("div");
    chartArea.className = `chart-area ${chartConfig.type || "bar"}`;

    // Generar datos de ejemplo si no existen
    const data = chartConfig.data || generateMockData(chartConfig.type);

    switch (chartConfig.type) {
      case "bar":
        renderBarChart(chartArea, data);
        break;
      case "line":
        renderLineChart(chartArea, data);
        break;
      case "pie":
        renderPieChart(chartArea, data);
        break;
      case "doughnut":
        renderDoughnutChart(chartArea, data);
        break;
      default:
        renderBarChart(chartArea, data);
    }

    chartDiv.appendChild(title);
    chartDiv.appendChild(chartArea);
    container.appendChild(chartDiv);
  };

  const generateMockData = (type) => {
    switch (type) {
      case "pie":
      case "doughnut":
        return [
          { label: "OEM", value: 45, color: "#007acc" },
          { label: "R&O", value: 30, color: "#28a745" },
          { label: "Tool Room", value: 25, color: "#ffc107" },
        ];
      default:
        return [
          { label: "Ene", value: 65 },
          { label: "Feb", value: 78 },
          { label: "Mar", value: 82 },
          { label: "Abr", value: 71 },
          { label: "May", value: 89 },
          { label: "Jun", value: 95 },
        ];
    }
  };

  const renderBarChart = (container, data) => {
    const maxValue = Math.max(...data.map((d) => d.value));
    container.innerHTML = `
      <div class="bar-chart">
        ${data
          .map(
            (item) => `
          <div class="bar-item">
            <div class="bar" style="height: ${
              (item.value / maxValue) * 100
            }%; background: ${item.color || "#007acc"}">
              <span class="bar-value">${item.value}</span>
            </div>
            <span class="bar-label">${item.label}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  };

  const renderLineChart = (container, data) => {
    const maxValue = Math.max(...data.map((d) => d.value));
    const points = data
      .map((item, index) => {
        const x = (index / (data.length - 1)) * 280 + 10;
        const y = 150 - (item.value / maxValue) * 120;
        return `${x},${y}`;
      })
      .join(" ");

    container.innerHTML = `
      <div class="line-chart">
        <svg width="300" height="180">
          <polyline points="${points}" stroke="#007acc" stroke-width="3" fill="none"/>
          ${data
            .map((item, index) => {
              const x = (index / (data.length - 1)) * 280 + 10;
              const y = 150 - (item.value / maxValue) * 120;
              return `
              <circle cx="${x}" cy="${y}" r="4" fill="#007acc"/>
              <text x="${x}" y="170" text-anchor="middle" fill="white" font-size="12">${item.label}</text>
            `;
            })
            .join("")}
        </svg>
      </div>
    `;
  };

  const renderPieChart = (container, data) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = 0;

    container.innerHTML = `
      <div class="pie-chart">
        <svg width="200" height="200">
          ${data
            .map((item) => {
              const percentage = (item.value / total) * 360;
              const startAngle = currentAngle;
              const endAngle = currentAngle + percentage;
              currentAngle += percentage;

              const x1 =
                100 + 80 * Math.cos(((startAngle - 90) * Math.PI) / 180);
              const y1 =
                100 + 80 * Math.sin(((startAngle - 90) * Math.PI) / 180);
              const x2 = 100 + 80 * Math.cos(((endAngle - 90) * Math.PI) / 180);
              const y2 = 100 + 80 * Math.sin(((endAngle - 90) * Math.PI) / 180);

              const largeArcFlag = percentage > 180 ? 1 : 0;

              return `
              <path d="M 100,100 L ${x1},${y1} A 80,80 0 ${largeArcFlag},1 ${x2},${y2} z"
                    fill="${item.color}" stroke="white" stroke-width="2"/>
            `;
            })
            .join("")}
        </svg>
        <div class="pie-legend">
          ${data
            .map(
              (item) => `
            <div class="legend-item">
              <div class="legend-color" style="background: ${item.color}"></div>
              <span>${item.label}: ${item.value}%</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  };

  const renderDoughnutChart = (container, data) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = 0;

    container.innerHTML = `
      <div class="doughnut-chart">
        <svg width="200" height="200">
          ${data
            .map((item) => {
              const percentage = (item.value / total) * 360;
              const startAngle = currentAngle;
              const endAngle = currentAngle + percentage;
              currentAngle += percentage;

              const x1 =
                100 + 80 * Math.cos(((startAngle - 90) * Math.PI) / 180);
              const y1 =
                100 + 80 * Math.sin(((startAngle - 90) * Math.PI) / 180);
              const x2 = 100 + 80 * Math.cos(((endAngle - 90) * Math.PI) / 180);
              const y2 = 100 + 80 * Math.sin(((endAngle - 90) * Math.PI) / 180);

              const x3 = 100 + 40 * Math.cos(((endAngle - 90) * Math.PI) / 180);
              const y3 = 100 + 40 * Math.sin(((endAngle - 90) * Math.PI) / 180);
              const x4 =
                100 + 40 * Math.cos(((startAngle - 90) * Math.PI) / 180);
              const y4 =
                100 + 40 * Math.sin(((startAngle - 90) * Math.PI) / 180);

              const largeArcFlag = percentage > 180 ? 1 : 0;

              return `
              <path d="M ${x1},${y1} A 80,80 0 ${largeArcFlag},1 ${x2},${y2} L ${x3},${y3} A 40,40 0 ${largeArcFlag},0 ${x4},${y4} z"
                    fill="${item.color}" stroke="white" stroke-width="2"/>
            `;
            })
            .join("")}
        </svg>
      </div>
    `;
  };

  const renderTable = () => {
    if (!config.table || !config.table.data) {
      return (
        <div className="table-placeholder">
          <div className="placeholder-content">
            <div className="table-icon">📋</div>
            <p>No hay datos de tabla disponibles</p>
          </div>
        </div>
      );
    }

    const { headers, data, config: tableConfig } = config.table;

    return (
      <div className="data-table-container">
        {config.table.title && (
          <h3 className="table-title">{config.table.title}</h3>
        )}
        <div className="table-wrapper">
          <table className="data-table">
            {headers && (
              <thead>
                <tr>
                  {headers.map((header, index) => (
                    <th
                      key={index}
                      className={tableConfig?.columnClasses?.[index] || ""}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {data.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={rowIndex % 2 === 0 ? "even" : "odd"}
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={tableConfig?.columnClasses?.[cellIndex] || ""}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {config.table.footer && (
          <div className="table-footer">{config.table.footer}</div>
        )}
      </div>
    );
  };

  return (
    <div className={`slide data-slide ${isActive ? "active" : ""}`}>
      <div className="slide-content">
        {/* Header */}
        {(config.title || config.subtitle) && (
          <div className="slide-header">
            {config.title && <h1 className="slide-title">{config.title}</h1>}
            {config.subtitle && (
              <h2 className="slide-subtitle">{config.subtitle}</h2>
            )}
          </div>
        )}

        {/* Charts Section */}
        <div className="charts-section">
          <div className="chart-container" ref={chart1Ref}></div>
          <div className="chart-container" ref={chart2Ref}></div>
        </div>

        {/* Table Section */}
        <div className="table-section">{renderTable()}</div>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>Cargando datos...</p>
            </div>
          </div>
        )}

        {/* Error Overlay */}
        {error && (
          <div className="error-overlay">
            <div className="error-content">
              <div className="error-icon">❌</div>
              <h3>Error al cargar datos</h3>
              <p>{error}</p>
              <button onClick={() => setError(null)} className="error-dismiss">
                Cerrar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Slide Number */}
      <div className="slide-number">
        {slideNumber} / {totalSlides}
      </div>
    </div>
  );
};

export default DataSlide;

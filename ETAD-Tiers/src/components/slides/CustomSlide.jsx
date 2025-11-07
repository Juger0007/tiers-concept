import React from "react";
import "./CustomSlide.css";

const CustomSlide = ({ isActive, config, slideNumber, totalSlides }) => {
  const renderCustomContent = () => {
    if (config.content) {
      // Si el contenido es un string HTML
      if (typeof config.content === "string") {
        return (
          <div
            className="custom-html-content"
            dangerouslySetInnerHTML={{ __html: config.content }}
          />
        );
      }

      // Si el contenido es un array de elementos
      if (Array.isArray(config.content)) {
        return config.content.map((item, index) => (
          <div key={index} className={`content-item ${item.type || "text"}`}>
            {renderContentItem(item)}
          </div>
        ));
      }

      // Si el contenido es un objeto
      if (typeof config.content === "object") {
        return renderContentItem(config.content);
      }
    }

    return <p>No hay contenido configurado</p>;
  };

  const renderContentItem = (item) => {
    switch (item.type) {
      case "text":
        return (
          <div
            className={`text-content ${item.align || "left"} ${
              item.size || "medium"
            }`}
          >
            <p style={item.style}>{item.text}</p>
          </div>
        );

      case "title":
        return (
          <h1
            className={`title-content ${item.align || "center"} ${
              item.size || "large"
            }`}
            style={item.style}
          >
            {item.text}
          </h1>
        );

      case "subtitle":
        return (
          <h2
            className={`subtitle-content ${item.align || "center"} ${
              item.size || "medium"
            }`}
            style={item.style}
          >
            {item.text}
          </h2>
        );

      case "list":
        return (
          <div className={`list-content ${item.align || "left"}`}>
            <ul className={item.style === "numbered" ? "numbered" : "bulleted"}>
              {item.items.map((listItem, index) => (
                <li key={index}>{listItem}</li>
              ))}
            </ul>
          </div>
        );

      case "table":
        return (
          <div className="table-content">
            <table className="custom-table">
              {item.headers && (
                <thead>
                  <tr>
                    {item.headers.map((header, index) => (
                      <th key={index}>{header}</th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {item.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "image":
        return (
          <div className={`image-content ${item.align || "center"}`}>
            <img
              src={item.src}
              alt={item.alt || "Custom content image"}
              style={item.style}
              className={item.className || ""}
            />
            {item.caption && <p className="image-caption">{item.caption}</p>}
          </div>
        );

      case "button":
        return (
          <div className={`button-content ${item.align || "center"}`}>
            <button
              className={`custom-button ${item.variant || "primary"}`}
              onClick={item.onClick}
              style={item.style}
            >
              {item.text}
            </button>
          </div>
        );

      case "card":
        return (
          <div
            className={`card-content ${item.size || "medium"}`}
            style={item.style}
          >
            {item.title && <h3 className="card-title">{item.title}</h3>}
            {item.content && <div className="card-body">{item.content}</div>}
            {item.footer && <div className="card-footer">{item.footer}</div>}
          </div>
        );

      case "columns":
        return (
          <div className={`columns-content columns-${item.count || 2}`}>
            {item.columns.map((column, index) => (
              <div key={index} className="column">
                {Array.isArray(column)
                  ? column.map((colItem, colIndex) => (
                      <div key={colIndex}>{renderContentItem(colItem)}</div>
                    ))
                  : renderContentItem(column)}
              </div>
            ))}
          </div>
        );

      case "spacer":
        return (
          <div
            className="spacer"
            style={{ height: item.height || "2rem" }}
          ></div>
        );

      default:
        return <div className="unknown-content">{JSON.stringify(item)}</div>;
    }
  };

  const getSlideVariant = () => {
    return config.variant || "default";
  };

  const getSlideBackground = () => {
    if (config.background) {
      if (config.background.type === "gradient") {
        return {
          background: `linear-gradient(${
            config.background.direction || "135deg"
          }, ${config.background.colors.join(", ")})`,
        };
      } else if (config.background.type === "image") {
        return {
          backgroundImage: `url(${config.background.src})`,
          backgroundSize: config.background.size || "cover",
          backgroundPosition: config.background.position || "center",
          backgroundRepeat: config.background.repeat || "no-repeat",
        };
      } else if (config.background.type === "color") {
        return {
          backgroundColor: config.background.color,
        };
      }
    }
    return {};
  };

  return (
    <div
      className={`slide custom-slide ${
        isActive ? "active" : ""
      } variant-${getSlideVariant()}`}
      style={getSlideBackground()}
    >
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

        {/* Custom Content */}
        <div className="slide-body">{renderCustomContent()}</div>

        {/* Footer */}
        {config.footer && (
          <div className="slide-footer">
            {typeof config.footer === "string" ? (
              <p>{config.footer}</p>
            ) : (
              renderContentItem(config.footer)
            )}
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

export default CustomSlide;

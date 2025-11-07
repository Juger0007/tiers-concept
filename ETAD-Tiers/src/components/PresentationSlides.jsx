import React, { useState, useEffect } from "react";
import MediaSlide from "./slides/MediaSlide";
import CustomSlide from "./slides/CustomSlide";
import DataSlide from "./slides/DataSlide";
import "./PresentationSlides.css";

const PresentationSlides = ({ slidesConfig }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Navegación con teclado
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        nextSlide();
      } else if (event.key === "ArrowLeft") {
        prevSlide();
      } else if (event.key === "Escape") {
        setIsFullscreen(false);
      } else if (event.key === "F11" || event.key === "f") {
        event.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev < slidesConfig.length - 1 ? prev + 1 : prev
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const renderSlide = (slide, index) => {
    const commonProps = {
      key: index,
      isActive: index === currentSlide,
      slideNumber: index + 1,
      totalSlides: slidesConfig.length,
    };

    switch (slide.type) {
      case "media":
        return <MediaSlide {...commonProps} config={slide} />;
      case "custom":
        return <CustomSlide {...commonProps} config={slide} />;
      case "data":
        return <DataSlide {...commonProps} config={slide} />;
      default:
        return <div>Tipo de slide no válido</div>;
    }
  };

  return (
    <div
      className={`presentation-container ${isFullscreen ? "fullscreen" : ""}`}
    >
      {/* Slides Container */}
      <div className="slides-wrapper">
        {slidesConfig.map((slide, index) => renderSlide(slide, index))}
      </div>

      {/* Navigation Controls */}
      <div className="presentation-controls">
        <button
          className="nav-button prev"
          onClick={prevSlide}
          disabled={currentSlide === 0}
        >
          ← Anterior
        </button>

        <div className="slide-counter">
          {currentSlide + 1} / {slidesConfig.length}
        </div>

        <button
          className="nav-button next"
          onClick={nextSlide}
          disabled={currentSlide === slidesConfig.length - 1}
        >
          Siguiente →
        </button>

        <button
          className="fullscreen-button"
          onClick={toggleFullscreen}
          title="Pantalla completa (F11)"
        >
          ⛶
        </button>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${((currentSlide + 1) / slidesConfig.length) * 100}%`,
          }}
        />
      </div>

      {/* Slide Thumbnails/Navigator */}
      <div className="slide-navigator">
        {slidesConfig.map((slide, index) => (
          <div
            key={index}
            className={`slide-thumb ${index === currentSlide ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            title={`Slide ${index + 1}: ${slide.title || slide.type}`}
          >
            {index + 1}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PresentationSlides;

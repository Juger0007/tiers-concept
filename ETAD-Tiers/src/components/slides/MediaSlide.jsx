import React, { useState, useRef, useEffect } from "react";
import "./MediaSlide.css";

const MediaSlide = ({ isActive, config, slideNumber, totalSlides }) => {
  const [isMediaLoaded, setIsMediaLoaded] = useState(false);
  const [mediaError, setMediaError] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (isActive && videoRef.current && config.media.type === "video") {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(console.error);
    } else if (!isActive && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isActive, config.media.type]);

  const handleMediaLoad = () => {
    setIsMediaLoaded(true);
    setMediaError(false);
  };

  const handleMediaError = () => {
    setMediaError(true);
    setIsMediaLoaded(false);
  };

  const renderMedia = () => {
    if (!config.media || !config.media.src) {
      return (
        <div className="media-placeholder">
          <div className="placeholder-icon">🖼️</div>
          <p>No hay medios configurados</p>
        </div>
      );
    }

    if (mediaError) {
      return (
        <div className="media-error">
          <div className="error-icon">❌</div>
          <p>Error al cargar el archivo</p>
          <small>{config.media.src}</small>
        </div>
      );
    }

    switch (config.media.type) {
      case "image":
        return (
          <div className="media-container image-container">
            <img
              src={config.media.src}
              alt={config.media.alt || config.title}
              onLoad={handleMediaLoad}
              onError={handleMediaError}
              className={`slide-image ${isMediaLoaded ? "loaded" : ""}`}
            />
            {!isMediaLoaded && (
              <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Cargando imagen...</p>
              </div>
            )}
          </div>
        );

      case "video":
        return (
          <div className="media-container video-container">
            <video
              ref={videoRef}
              src={config.media.src}
              onLoadedData={handleMediaLoad}
              onError={handleMediaError}
              className={`slide-video ${isMediaLoaded ? "loaded" : ""}`}
              controls={config.media.controls !== false}
              autoPlay={config.media.autoplay !== false && isActive}
              loop={config.media.loop || false}
              muted={config.media.muted || false}
            />
            {!isMediaLoaded && (
              <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Cargando video...</p>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="media-placeholder">
            <div className="placeholder-icon">❓</div>
            <p>Tipo de medio no soportado: {config.media.type}</p>
          </div>
        );
    }
  };

  return (
    <div className={`slide media-slide ${isActive ? "active" : ""}`}>
      <div className="slide-content">
        {/* Header */}
        {config.title && (
          <div className="slide-header">
            <h1 className="slide-title">{config.title}</h1>
            {config.subtitle && (
              <h2 className="slide-subtitle">{config.subtitle}</h2>
            )}
          </div>
        )}

        {/* Media Content */}
        <div className="slide-body">{renderMedia()}</div>

        {/* Footer */}
        {(config.description || config.caption) && (
          <div className="slide-footer">
            {config.description && (
              <p className="slide-description">{config.description}</p>
            )}
            {config.caption && (
              <p className="slide-caption">{config.caption}</p>
            )}
          </div>
        )}

        {/* Additional Content */}
        {config.overlay && (
          <div className="slide-overlay">
            {config.overlay.map((item, index) => (
              <div
                key={index}
                className={`overlay-item ${item.position || "center"}`}
              >
                {item.content}
              </div>
            ))}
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

export default MediaSlide;

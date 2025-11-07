# Sistema de Slides Dinámicos - ETAD Tiers

Un sistema de presentaciones dinámicas construido con React que permite crear slides interactivos con diferentes tipos de contenido.

## Características

### 🖼️ Media Slides
- Soporte para imágenes y videos
- Controles de reproducción personalizables
- Overlay de contenido
- Carga lazy y manejo de errores
- Subtítulos y descripciones

### 🎨 Custom Slides
- Contenido completamente personalizable
- Múltiples tipos de componentes:
  - Texto y títulos
  - Listas numeradas y con viñetas
  - Tablas personalizadas
  - Imágenes con leyendas
  - Botones interactivos
  - Tarjetas de contenido
  - Layouts de columnas
  - Contenido HTML personalizado
- Diferentes variantes de diseño
- Fondos personalizables (gradientes, imágenes, colores)

### 📊 Data Slides
- Layout específico: 2 gráficas arriba, 1 tabla abajo
- Soporte para múltiples tipos de gráficas:
  - Gráficas de barras
  - Gráficas de líneas
  - Gráficas de pastel
  - Gráficas de dona
- Tablas de datos con estilos personalizables
- Placeholders para datos no disponibles
- Estados de carga y error

## Navegación

### Controles de Teclado
- `→` o `Espacio`: Siguiente slide
- `←`: Slide anterior
- `F11` o `F`: Pantalla completa
- `Escape`: Salir de pantalla completa

### Controles de UI
- Botones de navegación
- Contador de slides
- Barra de progreso
- Navegador de miniaturas
- Botón de pantalla completa

## Configuración

### Estructura Básica de un Slide

```javascript
const slide = {
  type: 'media' | 'custom' | 'data',
  title: 'Título del slide',
  subtitle: 'Subtítulo opcional',
  // ... configuración específica por tipo
}
```

### Media Slide

```javascript
{
  type: 'media',
  title: 'Mi Slide con Media',
  subtitle: 'Descripción del contenido',
  media: {
    type: 'image' | 'video',
    src: '/ruta/al/archivo',
    alt: 'Texto alternativo',
    controls: true, // solo para video
    autoplay: false, // solo para video
    loop: false, // solo para video
    muted: true // solo para video
  },
  description: 'Descripción adicional',
  caption: 'Leyenda del medio',
  overlay: [
    {
      position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center',
      content: 'Contenido del overlay'
    }
  ]
}
```

### Custom Slide

```javascript
{
  type: 'custom',
  title: 'Mi Slide Personalizado',
  variant: 'default' | 'centered' | 'left' | 'right' | 'minimal' | 'bold',
  background: {
    type: 'gradient' | 'image' | 'color',
    colors: ['#color1', '#color2'], // para gradient
    direction: '45deg', // para gradient
    src: '/imagen.jpg', // para image
    color: '#ffffff' // para color sólido
  },
  content: [
    {
      type: 'title',
      text: 'Título',
      align: 'left' | 'center' | 'right',
      size: 'small' | 'medium' | 'large' | 'extra-large'
    },
    {
      type: 'text',
      text: 'Contenido de texto',
      align: 'left' | 'center' | 'right',
      size: 'small' | 'medium' | 'large' | 'extra-large'
    },
    {
      type: 'list',
      style: 'bulleted' | 'numbered',
      items: ['Item 1', 'Item 2', 'Item 3']
    },
    {
      type: 'table',
      headers: ['Col 1', 'Col 2', 'Col 3'],
      rows: [
        ['Dato 1', 'Dato 2', 'Dato 3'],
        ['Dato 4', 'Dato 5', 'Dato 6']
      ]
    },
    {
      type: 'image',
      src: '/imagen.jpg',
      alt: 'Descripción',
      caption: 'Leyenda de la imagen',
      align: 'left' | 'center' | 'right'
    },
    {
      type: 'button',
      text: 'Mi Botón',
      variant: 'primary' | 'secondary' | 'danger',
      onClick: () => console.log('Click!'),
      align: 'left' | 'center' | 'right'
    },
    {
      type: 'card',
      title: 'Título de la Tarjeta',
      content: 'Contenido de la tarjeta',
      footer: 'Pie de la tarjeta',
      size: 'small' | 'medium' | 'large'
    },
    {
      type: 'columns',
      count: 2 | 3 | 4,
      columns: [
        // Array de contenido para cada columna
        [{ type: 'text', text: 'Columna 1' }],
        [{ type: 'text', text: 'Columna 2' }]
      ]
    },
    {
      type: 'spacer',
      height: '2rem'
    }
  ],
  footer: 'Contenido del pie'
}
```

### Data Slide

```javascript
{
  type: 'data',
  title: 'Mi Slide de Datos',
  subtitle: 'Análisis de métricas',
  charts: {
    chart1: {
      type: 'bar' | 'line' | 'pie' | 'doughnut',
      title: 'Título de la Gráfica 1',
      data: [
        { label: 'Categoría 1', value: 100, color: '#007acc' },
        { label: 'Categoría 2', value: 80, color: '#28a745' }
      ]
    },
    chart2: {
      type: 'line',
      title: 'Título de la Gráfica 2',
      data: [
        { label: 'Ene', value: 65 },
        { label: 'Feb', value: 78 }
      ]
    }
  },
  table: {
    title: 'Título de la Tabla',
    headers: ['Columna 1', 'Columna 2', 'Columna 3'],
    data: [
      ['Dato 1', 'Dato 2', 'Dato 3'],
      ['Dato 4', 'Dato 5', 'Dato 6']
    ],
    config: {
      columnClasses: ['text-bold', 'align-center', 'align-right']
    },
    footer: 'Nota adicional sobre la tabla'
  },
  onLoadData: async () => {
    // Función para cargar datos dinámicamente
  }
}
```

## Integración con APIs

El sistema permite integrar datos dinámicos desde APIs:

```javascript
// En tu configuración de slide
{
  type: 'data',
  title: 'Métricas en Tiempo Real',
  onLoadData: async () => {
    // Cargar datos desde API
    const response = await fetch('/api/metrics');
    const data = await response.json();
    
    // Actualizar configuración del slide
    updateSlideData(data);
  }
}
```

## Personalización de Estilos

### CSS Variables
El sistema usa variables CSS que puedes sobrescribir:

```css
:root {
  --slide-primary-color: #007acc;
  --slide-secondary-color: #28a745;
  --slide-background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --slide-text-color: #ffffff;
  --slide-border-radius: 15px;
}
```

### Clases CSS Personalizadas
Puedes agregar clases CSS personalizadas a los elementos:

```javascript
{
  type: 'custom',
  content: [
    {
      type: 'text',
      text: 'Mi texto',
      className: 'mi-clase-personalizada'
    }
  ]
}
```

## Extensibilidad

### Agregar Nuevos Tipos de Slide
1. Crear componente React en `src/components/slides/`
2. Agregar importación en `PresentationSlides.jsx`
3. Añadir case en el switch de `renderSlide()`

### Agregar Nuevos Tipos de Contenido Custom
1. Crear función de renderizado en `CustomSlide.jsx`
2. Agregar case en el switch de `renderContentItem()`
3. Documentar la nueva configuración

## Archivos Principales

- `src/components/PresentationSlides.jsx` - Componente principal
- `src/components/slides/MediaSlide.jsx` - Slides de medios
- `src/components/slides/CustomSlide.jsx` - Slides personalizados  
- `src/components/slides/DataSlide.jsx` - Slides de datos
- `src/config/presentationConfig.js` - Configuración de ejemplo
- `src/config/TiersConfig.js` - Configuración específica ETAD

## Uso

1. Configurar slides en `presentationConfig.js`
2. Importar y usar el componente `PresentationSlides`
3. Pasar la configuración como prop `slidesConfig`

```jsx
import PresentationSlides from './components/PresentationSlides';
import { presentationConfig } from './config/presentationConfig';

function App() {
  return <PresentationSlides slidesConfig={presentationConfig} />;
}
```

## Rendimiento

- Lazy loading de imágenes y videos
- Renderizado condicional de slides activos
- Optimizaciones de CSS para animaciones suaves
- Manejo eficiente de eventos de teclado

## Compatibilidad

- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- Soporte para pantalla completa
- Responsive design para móviles y tablets
- Soporte para teclado y navegación táctil
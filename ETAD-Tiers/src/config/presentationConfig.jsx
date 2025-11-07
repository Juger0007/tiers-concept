// Configuración de ejemplo para los slides de presentación
// Este archivo muestra cómo estructurar los diferentes tipos de slides

export const presentationConfig = [
  // Slide inicial con imagen
  {
    type: 'media',
    title: 'ETAD Tiers Dashboard',
    subtitle: 'Presentación de Métricas y KPIs',
    media: {
      type: 'image',
      src: '/api/placeholder/800/600',
      alt: 'ETAD Dashboard'
    },
    description: 'Bienvenidos al sistema de métricas ETAD Tiers'
  },

  // Slide con video
  {
    type: 'media',
    title: 'Proceso de Manufactura',
    media: {
      type: 'video',
      src: '/videos/manufacturing-process.mp4',
      controls: true,
      autoplay: false,
      loop: true
    },
    caption: 'Video explicativo del proceso de manufactura'
  },

  // Slide custom - Agenda
  {
    type: 'custom',
    title: 'Agenda de la Presentación',
    variant: 'centered',
    content: [
      {
        type: 'list',
        style: 'numbered',
        items: [
          'Métricas Tier 1 - Visión General',
          'Análisis de Performance OEM',
          'Resultados R&O (Repair & Overhaul)',
          'Tool Room - Indicadores Clave',
          'Tendencias y Predicciones',
          'Plan de Acción y Mejoras'
        ]
      }
    ]
  },

  // Slide custom - Objetivos
  {
    type: 'custom',
    title: 'Objetivos del Tier System',
    variant: 'minimal',
    background: {
      type: 'gradient',
      colors: ['#1e3c72', '#2a5298'],
      direction: '45deg'
    },
    content: [
      {
        type: 'columns',
        count: 3,
        columns: [
          [
            {
              type: 'card',
              title: '🎯 Eficiencia',
              content: 'Mejorar la eficiencia operacional a través de métricas precisas y actionables'
            }
          ],
          [
            {
              type: 'card',
              title: '📊 Visibilidad',
              content: 'Proporcionar visibilidad completa de los procesos de manufactura'
            }
          ],
          [
            {
              type: 'card',
              title: '🔄 Mejora Continua',
              content: 'Establecer un ciclo de mejora continua basado en datos'
            }
          ]
        ]
      }
    ]
  },

  // Slide con datos - Métricas OEM Tier 1
  {
    type: 'data',
    title: 'Métricas OEM - Tier 1',
    subtitle: 'Indicadores Clave de Performance',
    charts: {
      chart1: {
        type: 'bar',
        title: 'Días Sin Incidentes por Área',
        data: [
          { label: 'P1 EP&A', value: 45, color: '#007acc' },
          { label: 'P1 HT', value: 32, color: '#28a745' },
          { label: 'P2 HT', value: 28, color: '#ffc107' },
          { label: 'P3', value: 51, color: '#dc3545' }
        ]
      },
      chart2: {
        type: 'line',
        title: 'Tendencia de Defectos',
        data: [
          { label: 'Ene', value: 15 },
          { label: 'Feb', value: 12 },
          { label: 'Mar', value: 8 },
          { label: 'Abr', value: 10 },
          { label: 'May', value: 6 },
          { label: 'Jun', value: 4 }
        ]
      }
    },
    table: {
      title: 'Detalles por Línea de Producción',
      headers: ['Línea', 'Target', 'Actual', 'Status', 'Acción Requerida'],
      data: [
        ['P1 EP&A', '95%', '92%', '🔴', 'Revisar proceso'],
        ['P1 HT', '90%', '94%', '🟢', 'Mantener'],
        ['P2 HT', '88%', '91%', '🟢', 'Mantener'],
        ['P3', '85%', '89%', '🟢', 'Mantener'],
        ['R&O', '80%', '76%', '🟡', 'Mejora requerida']
      ],
      config: {
        columnClasses: ['text-bold', '', '', 'align-center', '']
      }
    }
  },

  // Slide con datos - Análisis R&O
  {
    type: 'data',
    title: 'Análisis R&O (Repair & Overhaul)',
    subtitle: 'Métricas de Reparación y Reacondicionamiento',
    charts: {
      chart1: {
        type: 'pie',
        title: 'Distribución por Tipo de Trabajo',
        data: [
          { label: 'Reparaciones', value: 55, color: '#e74c3c' },
          { label: 'Overhaul', value: 30, color: '#3498db' },
          { label: 'Mantenimiento', value: 15, color: '#2ecc71' }
        ]
      },
      chart2: {
        type: 'doughnut',
        title: 'Estado de Órdenes',
        data: [
          { label: 'Completadas', value: 70, color: '#27ae60' },
          { label: 'En Proceso', value: 20, color: '#f39c12' },
          { label: 'Atrasadas', value: 10, color: '#e74c3c' }
        ]
      }
    },
    table: {
      title: 'Órdenes Críticas R&O',
      headers: ['Orden #', 'Cliente', 'Tipo', 'Días Atraso', 'Responsable'],
      data: [
        ['RO-2024-001', 'Airlines A', 'Engine Repair', '5', 'Juan Pérez'],
        ['RO-2024-002', 'Airlines B', 'Overhaul', '2', 'María García'],
        ['RO-2024-003', 'Airlines C', 'Component', '8', 'Carlos López'],
        ['RO-2024-004', 'Airlines A', 'Testing', '1', 'Ana Martín']
      ]
    }
  },

  // Slide custom - Comparativas
  {
    type: 'custom',
    title: 'Comparativa Trimestral',
    content: [
      {
        type: 'table',
        headers: ['Métrica', 'Q1 2024', 'Q2 2024', 'Variación', 'Tendencia'],
        rows: [
          ['Días sin Incidentes', '42', '47', '+12%', '⬆️'],
          ['Defectos por Unidad', '2.1', '1.8', '-14%', '⬇️'],
          ['Adherencia al Plan', '89%', '93%', '+4%', '⬆️'],
          ['Órdenes Vencidas', '15', '12', '-20%', '⬇️'],
          ['Productividad', '87%', '91%', '+5%', '⬆️']
        ]
      }
    ]
  },

  // Slide de imagen final
  {
    type: 'media',
    title: '¡Gracias!',
    subtitle: 'Preguntas y Comentarios',
    media: {
      type: 'image',
      src: '/api/placeholder/600/400',
      alt: 'Thank you slide'
    },
    overlay: [
      {
        position: 'bottom-right',
        content: (
          <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.7)', borderRadius: '10px' }}>
            <p style={{ margin: 0, color: 'white', fontSize: '0.9rem' }}>
              📧 etad-team@company.com<br/>
              📞 +1 (555) 123-4567
            </p>
          </div>
        )
      }
    ]
  }
];

// Configuraciones específicas para diferentes tipos de presentación
export const tierConfigurations = {
  oem: {
    name: 'OEM Manufacturing',
    metrics: ['DIAS SIN INCIDENTES', 'ESCAPES EXTERNOS', 'DEFECTOS', 'LPAS'],
    colors: ['#007acc', '#28a745', '#ffc107', '#dc3545']
  },
  ro: {
    name: 'Repair & Overhaul',
    metrics: ['DIAS SIN INCIDENTES', 'CARS', 'ADHERENCIA AL PLAN'],
    colors: ['#6f42c1', '#fd7e14', '#20c997']
  },
  toolRoom: {
    name: 'Tool Room',
    metrics: ['ESCAPES INTERNOS', 'DEFECTOS', 'ORDENES VENCIDAS'],
    colors: ['#e83e8c', '#6610f2', '#17a2b8']
  }
};

export default presentationConfig;
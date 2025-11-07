const TiersConfig = {
  OEM: {
    metricosChartTier1: [
      "DIAS SIN INCIDENTES",
      "ESCAPES EXTERNOS",
      "ESCAPES INTERNOS",
      "DEFECTOS",
      "LPAS",
      "ORDENES VENCIDAS",
      "ARRANQUE DE PLAN DE PRODUCCION",
      "ADHERENCIA AL PLAN",
      "MEJORA DE LABOR DE PRODUCTIVIDAD",
    ],
    metricosChartTier2: [
      "Machine Utilization",
      "DIAS SIN INCIDENTES",
      "CARS",
      "ESCAPES EXTERNOS",
      "ESCAPES INTERNOS",
      "DEFECTOS",
      "LPAS",
      "PROS",
      "ORDENES VENCIDAS",
      "ARRANQUE DE PLAN DE PRODUCCION",
      "ADHERENCIA AL PLAN",
      "MEJORA DE LABOR DE PRODUCTIVIDAD",
      "PRB",
      "LOCACION",
    ],

    metricosChartTier3: [
      "Machine Utilization",
      "DIAS SIN INCIDENTES",
      "CARS",
      "ESCAPES EXTERNOS",
      "ESCAPES INTERNOS",
      "PROS",
      "ORDENES VENCIDAS",
      "ARRANQUE DE PLAN DE PRODUCCION",
      "ADHERENCIA AL PLAN",
      "MEJORA DE LABOR DE PRODUCTIVIDAD",
      "LOCACION",
      "TPM",
    ],

    metricosChartTier4: [
      "DIAS SIN INCIDENTES1",
      "ESCAPES EXTERNOS1",
      "CARS1",
      //"ARRANQUE DE PLAN DE PRODUCCION2", "ADHERENCIA AL PLAN2", "MEJORA DE LABOR DE PRODUCTIVIDAD2", "ORDENES VENCIDAS2", "LOCACION2",  -- EP&A split  to P1 EP  & P1 A
      "ARRANQUE DE PLAN DE PRODUCCION7",
      "ADHERENCIA AL PLAN7",
      "MEJORA DE LABOR DE PRODUCTIVIDAD7",
      "ORDENES VENCIDAS7",
      "LOCACION7", // P1 EP
      "ARRANQUE DE PLAN DE PRODUCCION8",
      "ADHERENCIA AL PLAN8",
      "MEJORA DE LABOR DE PRODUCTIVIDAD8",
      "ORDENES VENCIDAS8",
      "LOCACION8", // P1 A
      "ARRANQUE DE PLAN DE PRODUCCION3",
      "ADHERENCIA AL PLAN3",
      "MEJORA DE LABOR DE PRODUCTIVIDAD3",
      "ORDENES VENCIDAS3",
      "LOCACION3",
      "ARRANQUE DE PLAN DE PRODUCCION4",
      "ADHERENCIA AL PLAN4",
      "MEJORA DE LABOR DE PRODUCTIVIDAD4",
      "ORDENES VENCIDAS4",
      "LOCACION4",
      "ARRANQUE DE PLAN DE PRODUCCION5",
      "ADHERENCIA AL PLAN5",
      "MEJORA DE LABOR DE PRODUCTIVIDAD5",
      "ORDENES VENCIDAS5",
      "LOCACION5",
      "ADHERENCIA AL PLAN6",
      "MEJORA DE LABOR DE PRODUCTIVIDAD6",
      "ORDENES VENCIDAS6",
    ],
  },
  RO: {
    metricosChartTier1RO: [
      "DIAS SIN INCIDENTES",
      "ESCAPES EXTERNOS",
      "ESCAPES INTERNOS",
      "LPAS",
      "ORDENES VENCIDAS",
      "ADHERENCIA AL PLAN",
      "MEJORA DE LABOR DE PRODUCTIVIDAD",
    ],

    metricosChartTier2RO: [
      "DIAS SIN INCIDENTES",
      "CARS",
      "ESCAPES EXTERNOS",
      "ESCAPES INTERNOS",
      "LPAS",
      "ORDENES VENCIDAS",
      "ADHERENCIA AL PLAN",
      "MEJORA DE LABOR DE PRODUCTIVIDAD",
    ],

    metricosChartTier3RO: [
      "DIAS SIN INCIDENTES",
      "CARS",
      "ESCAPES EXTERNOS",
      "ESCAPES INTERNOS",
      "ORDENES VENCIDAS",
      "ADHERENCIA AL PLAN",
      "MEJORA DE LABOR DE PRODUCTIVIDAD",
    ],
  },
  "Tool Room": {
    metricosChartTier1Sup: [
      "DIAS SIN INCIDENTES",
      "ESCAPES INTERNOS",
      "DEFECTOS",
      "LPAS",
      "ORDENES VENCIDAS",
    ],

    metricosChartTier2Sup: [
      "DIAS SIN INCIDENTES",
      "ESCAPES INTERNOS",
      "DEFECTOS",
      "LPAS",
      "ORDENES VENCIDAS",
    ],
  },
};

const chartList = {
  OEM: {
    1: metricosChartTier1,
    2: metricosChartTier2,
    3: metricosChartTier3,
    4: metricosChartTier4,
  },
  RO: {
    1: metricosChartTier1RO,
    2: metricosChartTier2RO,
    3: metricosChartTier3RO,
    4: metricosChartTier4,
  },
  "Tool Room": {
    1: metricosChartTier1Sup,
    2: metricosChartTier2Sup,
  },
};

const TierVSMDictionary = {
  1: "",
  2: "P1 EP&A",
  3: "P1 HT",
  4: "P2 HT",
  5: "P3",
  6: "R&O",
  7: "P1 EPG",
  8: "P1 EMPS",
};

export { TiersConfig, TierVSMDictionary, chartList };

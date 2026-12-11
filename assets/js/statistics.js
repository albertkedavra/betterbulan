/**
 * Statistics Page - Chart.js Implementation
 * Better Bulan Portal
 */

// Site branding color palette for charts
const CHART_COLORS = {
  primary: '#0032a0',
  primaryDark: '#002170',
  accent: '#F77F00',
  success: '#06A77D',
  danger: '#D62828',
  info: '#0077BE',
  secondary: '#003D82',
};

/**
 * Get chart color palette matching site branding
 * @param {number} count - Number of colors needed
 * @returns {Array} Array of color strings
 */
function getChartColors(count) {
  const palette = [
    CHART_COLORS.primary,
    CHART_COLORS.accent,
    CHART_COLORS.success,
    CHART_COLORS.info,
    CHART_COLORS.danger,
    CHART_COLORS.secondary,
    CHART_COLORS.primaryDark,
    '#8B5CF6', // purple
    '#EC4899', // pink
    '#14B8A6', // teal
    '#F59E0B', // amber
    '#6366F1', // indigo
  ];

  const colors = [];
  for (let i = 0; i < count; i++) {
    colors.push(palette[i % palette.length]);
  }
  return colors;
}

// Barangay population data (2024 Census) - Source: PSA, July 1, 2024
const barangayData = [
  { name: 'Zone II Poblacion', population: 5834, classification: 'Urban' },
  { name: 'San Vicente', population: 5309, classification: 'Rural' },
  { name: 'J. P. Laurel', population: 4162, classification: 'Rural' },
  { name: 'Zone VII Poblacion', population: 4108, classification: 'Urban' },
  { name: 'Lajong', population: 3639, classification: 'Rural' },
  { name: 'Benigno S. Aquino', population: 3560, classification: 'Rural' },
  { name: 'Otavi', population: 3452, classification: 'Rural' },
  { name: 'Managanaga', population: 3347, classification: 'Rural' },
  { name: 'San Isidro', population: 3152, classification: 'Rural' },
  { name: 'Butag', population: 3062, classification: 'Rural' },
  { name: 'Obrero', population: 2927, classification: 'Rural' },
  { name: 'San Francisco', population: 2869, classification: 'Rural' },
  { name: 'Fabrica', population: 2717, classification: 'Rural' },
  { name: 'Inararan', population: 2295, classification: 'Rural' },
  { name: 'Zone VIII Poblacion', population: 2183, classification: 'Urban' },
  { name: 'Quezon', population: 2008, classification: 'Rural' },
  { name: 'San Rafael', population: 1988, classification: 'Rural' },
  { name: 'Namo', population: 1982, classification: 'Rural' },
  { name: 'Gate', population: 1943, classification: 'Rural' },
  { name: 'G. del Pilar', population: 1907, classification: 'Rural' },
  { name: 'Beguin', population: 1823, classification: 'Rural' },
  { name: 'Calomagon', population: 1789, classification: 'Rural' },
  { name: 'Santa Remedios', population: 1747, classification: 'Rural' },
  { name: 'San Juan Bag-o', population: 1688, classification: 'Rural' },
  { name: 'Taromata', population: 1537, classification: 'Rural' },
  { name: 'Nasuje', population: 1528, classification: 'Rural' },
  { name: 'San Ramon', population: 1484, classification: 'Rural' },
  { name: 'Zone V Poblacion', population: 1465, classification: 'Urban' },
  { name: 'Somagongsong', population: 1464, classification: 'Rural' },
  { name: 'Marinab', population: 1398, classification: 'Rural' },
  { name: 'Santa Teresita', population: 1318, classification: 'Rural' },
  { name: 'Zone IV Poblacion', population: 1308, classification: 'Urban' },
  { name: 'N. Roque', population: 1281, classification: 'Rural' },
  { name: 'M. Roxas', population: 1261, classification: 'Rural' },
  { name: 'Magsaysay', population: 1183, classification: 'Rural' },
  { name: 'Montecalvario', population: 1156, classification: 'Rural' },
  { name: 'San Juan Daan', population: 1155, classification: 'Rural' },
  { name: 'Aguinaldo', population: 1114, classification: 'Rural' },
  { name: 'Abad Santos', population: 1034, classification: 'Rural' },
  { name: 'Danao', population: 1019, classification: 'Rural' },
  { name: 'Zone VI Poblacion', population: 974, classification: 'Urban' },
  { name: 'J. Gerona', population: 920, classification: 'Rural' },
  { name: 'Jamorawon', population: 869, classification: 'Rural' },
  { name: 'Calpi', population: 856, classification: 'Rural' },
  { name: 'Sigad', population: 813, classification: 'Rural' },
  { name: 'Libertad', population: 812, classification: 'Rural' },
  { name: 'Cadandanan', population: 792, classification: 'Rural' },
  { name: 'R. Gerona', population: 746, classification: 'Rural' },
  { name: 'Osmeña', population: 709, classification: 'Rural' },
  { name: 'Bonga', population: 675, classification: 'Rural' },
  { name: 'Bical', population: 673, classification: 'Rural' },
  { name: 'Zone I Poblacion', population: 668, classification: 'Urban' },
  { name: 'E. Quirino', population: 619, classification: 'Rural' },
  { name: 'Dolos', population: 609, classification: 'Rural' },
  { name: 'Zone III Poblacion', population: 604, classification: 'Urban' },
  { name: 'Sagrada', population: 602, classification: 'Rural' },
  { name: 'Palale', population: 574, classification: 'Rural' },
  { name: 'A. Bonifacio', population: 536, classification: 'Rural' },
  { name: 'Padre Diaz', population: 514, classification: 'Rural' },
  { name: 'Daganas', population: 423, classification: 'Rural' },
  { name: 'Recto', population: 367, classification: 'Rural' },
  { name: 'Antipolo', population: 339, classification: 'Rural' },
  { name: 'Cocok-Cabitan', population: 300, classification: 'Rural' },
];

// Historical population data (Census years)
const historicalData = {
  years: [1990, 1995, 2000, 2007, 2010, 2015, 2020, 2024],
  populations: [66450, 74219, 82688, 91730, 93943, 100076, 105190, 106919],
};

// Economic indicators data
const economicData = {
  registeredBusinesses: 1200,
  agriculturalLand: 8500, // hectares
  incomeClass: '1st Class',
  landArea: 196.96, // km²
};

// Chart instances storage
let chartInstances = {};

/**
 * Create population by barangay bar chart
 * @param {string} canvasId - Canvas element ID
 * @returns {Chart} Chart.js instance
 */
function createPopulationBarChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) {
    console.error(`Canvas element ${canvasId} not found`);
    return null;
  }

  // Sort by population (highest to lowest)
  const sortedData = [...barangayData].sort((a, b) => b.population - a.population);

  const chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sortedData.map((d) => d.name),
      datasets: [
        {
          label: 'Population',
          data: sortedData.map((d) => d.population),
          backgroundColor: CHART_COLORS.primary,
          borderColor: CHART_COLORS.primaryDark,
          borderWidth: 1,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return `Population: ${context.raw.toLocaleString()}`;
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          ticks: {
            callback: function (value) {
              return value.toLocaleString();
            },
          },
        },
      },
      onHover: (event, elements) => {
        event.native.target.style.cursor = elements.length ? 'pointer' : 'default';
      },
    },
  });

  chartInstances[canvasId] = chart;
  return chart;
}

/**
 * Create historical population line chart
 * @param {string} canvasId - Canvas element ID
 * @returns {Chart} Chart.js instance
 */
function createHistoricalLineChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) {
    console.error(`Canvas element ${canvasId} not found`);
    return null;
  }

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: historicalData.years,
      datasets: [
        {
          label: 'Population',
          data: historicalData.populations,
          borderColor: CHART_COLORS.primary,
          backgroundColor: 'rgba(0, 50, 160, 0.1)',
          fill: true,
          tension: 0.3,
          pointBackgroundColor: CHART_COLORS.primary,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return `Population: ${context.raw.toLocaleString()}`;
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            callback: function (value) {
              return value.toLocaleString();
            },
          },
        },
      },
    },
  });

  chartInstances[canvasId] = chart;
  return chart;
}

/**
 * Create population distribution pie chart
 * @param {string} canvasId - Canvas element ID
 * @returns {Chart} Chart.js instance
 */
function createDistributionPieChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) {
    console.error(`Canvas element ${canvasId} not found`);
    return null;
  }

  // Get top 10 barangays by population
  const top10 = [...barangayData].sort((a, b) => b.population - a.population).slice(0, 10);

  const totalPopulation = barangayData.reduce((sum, b) => sum + b.population, 0);
  const colors = getChartColors(10);

  const chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: top10.map((d) => d.name),
      datasets: [
        {
          data: top10.map((d) => d.population),
          backgroundColor: colors,
          borderColor: '#fff',
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'right',
          labels: {
            boxWidth: 12,
            padding: 10,
          },
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              const percentage = ((context.raw / totalPopulation) * 100).toFixed(1);
              return `${context.label}: ${context.raw.toLocaleString()} (${percentage}%)`;
            },
          },
        },
      },
    },
  });

  chartInstances[canvasId] = chart;
  return chart;
}

/**
 * Show loading indicator for a chart container
 * @param {string} containerId - Container element ID
 */
function showChartLoading(containerId) {
  const container = document.getElementById(containerId);
  if (container) {
    container.classList.add('chart-loading');
  }
}

/**
 * Hide loading indicator for a chart container
 * @param {string} containerId - Container element ID
 */
function hideChartLoading(containerId) {
  const container = document.getElementById(containerId);
  if (container) {
    container.classList.remove('chart-loading');
  }
}

/**
 * Initialize all charts on the statistics page
 */
function initializeCharts() {
  // Population by Barangay chart
  if (document.getElementById('populationBarChart')) {
    showChartLoading('populationChartContainer');
    createPopulationBarChart('populationBarChart');
    hideChartLoading('populationChartContainer');
  }

  // Historical Population chart
  if (document.getElementById('historicalLineChart')) {
    showChartLoading('historicalChartContainer');
    createHistoricalLineChart('historicalLineChart');
    hideChartLoading('historicalChartContainer');
  }

  // Population Distribution chart
  if (document.getElementById('distributionPieChart')) {
    showChartLoading('distributionChartContainer');
    createDistributionPieChart('distributionPieChart');
    hideChartLoading('distributionChartContainer');
  }
}

// Initialize charts when DOM is ready
document.addEventListener('DOMContentLoaded', initializeCharts);

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getChartColors,
    barangayData,
    historicalData,
    economicData,
    createPopulationBarChart,
    createHistoricalLineChart,
    createDistributionPieChart,
    initializeCharts,
    CHART_COLORS,
  };
}

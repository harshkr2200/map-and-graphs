// Transform the new data format to match the expected chart format
const rawData = [
  {
    "year": 1990,
    "scenario": "Historical",
    "sources": {
      "coal": 170,
      "gas": 30,
      "hydro": 25,
      "nuclear": 15,
      "windSolar": 2,
      "bio": 8,
      "oil": 3
    }
  },
  {
    "year": 1995,
    "scenario": "Historical",
    "sources": {
      "coal": 160,
      "gas": 35,
      "hydro": 28,
      "nuclear": 18,
      "windSolar": 5,
      "bio": 10,
      "oil": 4
    }
  },
  {
    "year": 2000,
    "scenario": "Historical",
    "sources": {
      "coal": 150,
      "gas": 45,
      "hydro": 30,
      "nuclear": 20,
      "windSolar": 12,
      "bio": 12,
      "oil": 5
    }
  },
  {
    "year": 2005,
    "scenario": "Historical",
    "sources": {
      "coal": 140,
      "gas": 55,
      "hydro": 32,
      "nuclear": 22,
      "windSolar": 20,
      "bio": 15,
      "oil": 6
    }
  },
  {
    "year": 2010,
    "scenario": "Historical",
    "sources": {
      "coal": 130,
      "gas": 65,
      "hydro": 35,
      "nuclear": 25,
      "windSolar": 35,
      "bio": 18,
      "oil": 7
    }
  },
  {
    "year": 2015,
    "scenario": "Historical",
    "sources": {
      "coal": 120,
      "gas": 70,
      "hydro": 38,
      "nuclear": 28,
      "windSolar": 50,
      "bio": 22,
      "oil": 8
    }
  },
  {
    "year": 2020,
    "scenario": "Historical",
    "sources": {
      "coal": 100,
      "gas": 75,
      "hydro": 40,
      "nuclear": 30,
      "windSolar": 70,
      "bio": 25,
      "oil": 10
    }
  },
  {
    "year": 2025,
    "scenario": "Historical",
    "sources": {
      "coal": 80,
      "gas": 80,
      "hydro": 42,
      "nuclear": 32,
      "windSolar": 90,
      "bio": 28,
      "oil": 12
    }
  },
  {
    "year": 2030,
    "scenario": "Delayed",
    "sources": {
      "coal": 40,
      "gas": 60,
      "hydro": 45,
      "nuclear": 35,
      "windSolar": 180,
      "bio": 30,
      "oil": 15
    }
  },
  {
    "year": 2035,
    "scenario": "Delayed",
    "sources": {
      "coal": 20,
      "gas": 40,
      "hydro": 48,
      "nuclear": 38,
      "windSolar": 250,
      "bio": 32,
      "oil": 12
    }
  },
  {
    "year": 2030,
    "scenario": "Ambition",
    "sources": {
      "coal": 10,
      "gas": 20,
      "hydro": 50,
      "nuclear": 40,
      "windSolar": 400,
      "bio": 35,
      "oil": 5
    }
  },
  {
    "year": 2035,
    "scenario": "Ambition",
    "sources": {
      "coal": 5,
      "gas": 10,
      "hydro": 55,
      "nuclear": 45,
      "windSolar": 460,
      "bio": 40,
      "oil": 3
    }
  }
];

// Transform data to the format expected by the chart
export const historicalData = rawData
  .filter(item => item.scenario === "Historical")
  .map(item => ({
    year: item.year,
    coal: item.sources.coal,
    gas: item.sources.gas,
    hydro: item.sources.hydro,
    nuclear: item.sources.nuclear,
    windSolar: item.sources.windSolar,
    bio: item.sources.bio,
    oil: item.sources.oil
  }));

export const delayedTransition = rawData
  .filter(item => item.scenario === "Delayed")
  .map(item => ({
    year: item.year,
    coal: item.sources.coal,
    gas: item.sources.gas,
    hydro: item.sources.hydro,
    nuclear: item.sources.nuclear,
    windSolar: item.sources.windSolar,
    bio: item.sources.bio,
    oil: item.sources.oil,
    scenario: "Delayed"
  }));

export const ambitionTransition = rawData
  .filter(item => item.scenario === "Ambition")
  .map(item => ({
    year: item.year,
    coal: item.sources.coal,
    gas: item.sources.gas,
    hydro: item.sources.hydro,
    nuclear: item.sources.nuclear,
    windSolar: item.sources.windSolar,
    bio: item.sources.bio,
    oil: item.sources.oil,
    scenario: "Ambition"
  }));

// Consolidated Fossil Fuel Data in one array format
export const FOSSIL_FUEL_DATA = [
    {
        "year": 1995,
        "coal": {
            "historical": 1.3,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": 1.3,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": 1.3,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 1997,
        "coal": {
            "historical": 12,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": 12,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": 3,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 1998,
        "coal": {
            "historical": 6,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": 6,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": 4.5,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 1999,
        "coal": {
            "historical": 8,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": 8,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": 5.2,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 2000,
        "coal": {
            "historical": 11,
            "netZero": 2,
            "businessAsUsual": 6,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": 11,
            "netZero": 2,
            "businessAsUsual": 6,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": 3.1,
            "netZero": 1,
            "businessAsUsual": 1.3,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 2005,
        "coal": {
            "historical": 12,
            "netZero": 6,
            "businessAsUsual": 3,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": 12,
            "netZero": 6,
            "businessAsUsual": 3,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": 4.3,
            "netZero": 4,
            "businessAsUsual": 4.5,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 2010,
        "coal": {
            "historical": 14,
            "netZero": 3,
            "businessAsUsual": 5.5,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": 14,
            "netZero": 3,
            "businessAsUsual": 5.5,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": 5,
            "netZero": 3.5,
            "businessAsUsual": 2.5,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 2015,
        "coal": {
            "historical": 12,
            "netZero": 4,
            "businessAsUsual": 3.5,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": 12,
            "netZero": 4,
            "businessAsUsual": 3.5,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": 1.5,
            "netZero": 2,
            "businessAsUsual": 3.5,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 2020,
        "coal": {
            "historical": null,
            "netZero": 2,
            "businessAsUsual": 6.5,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": null,
            "netZero": 2,
            "businessAsUsual": 6.5,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": null,
            "netZero": 2,
            "businessAsUsual": 1.5,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 2025,
        "coal": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "gas": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        },
        "oil": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": null,
            "delayedTransition": null
        }
    },
    {
        "year": 2030,
        "coal": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": 6,
            "delayedTransition": 4
        },
        "gas": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": 6,
            "delayedTransition": 4
        },
        "oil": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": 6,
            "delayedTransition": 4
        }
    },
    {
        "year": 2035,
        "coal": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": 8,
            "delayedTransition": 5
        },
        "gas": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": 8,
            "delayedTransition": 5
        },
        "oil": {
            "historical": null,
            "netZero": null,
            "businessAsUsual": null,
            "highAmbition": 8,
            "delayedTransition": 5
        }
    }
];

// fuel data 
export const FOSSIL_CHART_CONFIG = {
    LABELS: [1995, 1997, 1998, 1999, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035],

    COLORS: {
        COAL: {
            NET_ZERO: "#719595",
            BUSINESS_AS_USUAL: "#4e7272"
        },
        GAS: {
            NET_ZERO: "#3b82f6",
            BUSINESS_AS_USUAL: "#4f4ea8"
        },
        OIL: {
            NET_ZERO: "#c26867",
            BUSINESS_AS_USUAL: "#c26867"
        }
    },

    DATASETS: {
        coal: {
            historical: [1.3, 12, 6, 8, 11, 12, 14, 12, null, null, null],
            netZero: [null, null, null, null, 2, 6, 3, 4, 2, null, null, null],
            businessAsUsual: [null, null, null, null, 6, 3, 5.5, 3.5, 6.5, null, null, null],
            highAmbition: [null, null, null, null, null, null, null, null, null, null, 6, 8],
            delayedTransition: [null, null, null, null, null, null, null, null, null, null, 4, 5],
        },
        gas: {
            historical: [1.3, 12, 6, 8, 11, 12, 14, 12, null, null, null],
            netZero: [null, null, null, null, 2, 6, 3, 4, 2, null, null, null],
            businessAsUsual: [null, null, null, null, 6, 3, 5.5, 3.5, 6.5, null, null, null],
            highAmbition: [null, null, null, null, null, null, null, null, null, null, 6, 8],
            delayedTransition: [null, null, null, null, null, null, null, null, null, null, 4, 5],
        },
        oil: {
            historical: [1.3, 3, 4.5, 5.2, 3.1, 4.3, 5, 1.5, null, null, null],
            netZero: [null, null, null, null, 1, 4, 3.5, 2, 2, null, null, null],
            businessAsUsual: [null, null, null, null, 1.3, 4.5, 2.5, 3.5, 1.5, null, null, null],
            highAmbition: [null, null, null, null, null, null, null, null, null, null, 6, 8],
            delayedTransition: [null, null, null, null, null, null, null, null, null, null, 4, 5],
        }

    },
};

// export const chartData = [
//     { "year": 1990, "electricity": 90.319, "fgases": 1.425779, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1991, "electricity": 94.20752, "fgases": 1.444234, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1992, "electricity": 96.93602, "fgases": 1.029544, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1993, "electricity": 89.92461, "fgases": 1.272877, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1994, "electricity": 90.29253, "fgases": 0.875268, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1995, "electricity": 95.46664, "fgases": 0.898499, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1996, "electricity": 100.51436, "fgases": 2.462495, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1997, "electricity": 98.91033, "fgases": 2.545527, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1998, "electricity": 90.21781, "fgases": 2.129491, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 1999, "electricity": 89.70515, "fgases": 2.80293, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2000, "electricity": 106.98, "fgases": 2.915587, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2001, "electricity": 114.34, "fgases": 2.482269, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2002, "electricity": 119.39, "fgases": 3.248504, "ch4": 94.88814, "co2ffi": 418.2716, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2003, "electricity": 128.23, "fgases": 3.462422, "ch4": 96.99578, "co2ffi": 416.8553, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2004, "electricity": 130.39, "fgases": 3.579787, "ch4": 97.00952, "co2ffi": 420.8057, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2005, "electricity": 137.83, "fgases": 5.233854, "ch4": 99.07785, "co2ffi": 434.0064, "ndcToNetZero": null, "highAmbition": 762.232, "co2": null },
//     { "year": 2006, "electricity": 140.12, "fgases": 7.108629, "ch4": 101.3324, "co2ffi": 456.8348, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2007, "electricity": 145.9, "fgases": 8.976607, "ch4": 103.7081, "co2ffi": 496.3649, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2008, "electricity": 140.58, "fgases": 10.31334, "ch4": 105.8434, "co2ffi": 573.1086, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2009, "electricity": 148.36, "fgases": 10.84117, "ch4": 110.3614, "co2ffi": 532.876, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2010, "electricity": 149.34, "fgases": 11.94557, "ch4": 113.5902, "co2ffi": 507.1579, "ndcToNetZero": null, "highAmbition": 749.0012, "co2": null },
//     { "year": 2011, "electricity": 157.7, "fgases": 12.43707, "ch4": 117.2114, "co2ffi": 480.2555, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2012, "electricity": 163.09, "fgases": 11.93684, "ch4": 114.9457, "co2ffi": 486.402, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2013, "electricity": 162.47, "fgases": 12.7754, "ch4": 116.941, "co2ffi": 493.9668, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2014, "electricity": 159.43, "fgases": 14.48142, "ch4": 118.2868, "co2ffi": 500.3429, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2015, "electricity": 165.7, "fgases": 13.77367, "ch4": 126.709, "co2ffi": 495.7968, "ndcToNetZero": null, "highAmbition": 796.7717, "co2": null },
//     { "year": 2016, "electricity": 172.22, "fgases": 15.22511, "ch4": 134.1676, "co2ffi": 501.882, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2017, "electricity": 175.63, "fgases": 17.09117, "ch4": 141.4303, "co2ffi": 492.8806, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2018, "electricity": 183, "fgases": 18.58286, "ch4": 149.1566, "co2ffi": 501.9844, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2019, "electricity": 181.15, "fgases": 20.18874, "ch4": 157.0913, "co2ffi": 505.9649, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2020, "electricity": 158.61, "fgases": 21.46089, "ch4": 159.2054, "co2ffi": 478.5886, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2021, "electricity": 152.26, "fgases": 22.80934, "ch4": 159.2318, "co2ffi": 510.5908, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2022, "electricity": 163.09, "fgases": 24.16964, "ch4": 161.0963, "co2ffi": 531.4599, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2023, "electricity": 174.71, "fgases": 25.4966, "ch4": 163.0347, "co2ffi": 550.3456, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2024, "electricity": 175.16, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": null, "co2": null },
//     { "year": 2025, "electricity": null, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": 794.1698, "co2": null },
//     { "year": 2030, "electricity": null, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": 594.6, "highAmbition": 583.9943, "co2": null },
//     { "year": 2035, "electricity": null, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": 493.6744, "co2": null },
//     { "year": 2040, "electricity": null, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": 388.6197, "co2": null },
//     { "year": 2045, "electricity": null, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": 265.1139, "co2": null },
//     { "year": 2050, "electricity": null, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": 0, "highAmbition": 189.0093, "co2": null },
//     { "year": 2055, "electricity": null, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": 129.8265, "co2": null },
//     { "year": 2060, "electricity": null, "fgases": null, "ch4": null, "co2ffi": null, "ndcToNetZero": null, "highAmbition": 129.6214, "co2": null }
// ];
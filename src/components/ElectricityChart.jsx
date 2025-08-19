import {
    Area,
    Bar,
    XAxis,
    YAxis,
    ResponsiveContainer,
    CartesianGrid,
    Tooltip,
    ComposedChart,
    Legend
} from "recharts";

import { historicalData, delayedTransition, ambitionTransition } from "../data/data";

// Colors matching the image design
const COLORS = {
    coal: "#2d3748",      // Dark grey/black
    gas: "#ed8936",       // Orange/light brown
    hydro: "#3182ce",     // Blue
    nuclear: "#38b2ac",   // Light blue/cyan
    windSolar: "#48bb78", // Green
    bio: "#9f7aea",       // Purple
    oil: "#e53e3e"        // Red
};

// Combine all data
const allData = [
    ...historicalData,
    ...delayedTransition,
    ...ambitionTransition
];

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        const total = payload.reduce((sum, entry) => sum + (entry.value || 0), 0);
        
        return (
            <div className="bg-white p-4 border border-gray-300 rounded-lg shadow-lg">
                <p className="font-bold text-gray-800 mb-2">{`Year: ${label}`}</p>
                <div className="space-y-1">
                    {payload
                        .filter(entry => entry.value > 0)
                        .sort((a, b) => b.value - a.value)
                        .map((entry, index) => (
                            <div key={index} className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div 
                                        className="w-3 h-3 rounded-full" 
                                        style={{ backgroundColor: entry.color }}
                                    ></div>
                                    <span className="text-sm font-medium capitalize">
                                        {entry.name.replace(/(Delayed|Ambition)\s/, '')}
                                    </span>
                                </div>
                                <span className="text-sm font-semibold">
                                    {entry.value} TWh
                                </span>
                            </div>
                        ))}
                    <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between items-center font-bold">
                            <span>Total:</span>
                            <span>{total} TWh</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

const ElectricityChart = () => {
    // Process data to group scenarios by year and sort chronologically
    const processedData = allData.reduce((acc, item) => {
        if (!item.scenario) {
            // Historical data
            acc.push({
                ...item,
                type: 'historical'
            });
        } else {
            // Scenario data - group by year
            const existing = acc.find(d => d.year === item.year);
            if (existing) {
                existing[item.scenario] = { ...item };
            } else {
                acc.push({
                    year: item.year,
                    [item.scenario]: { ...item },
                    isScenarioGroup: true,
                    type: 'scenario'
                });
            }
        }
        return acc;
    }, []).sort((a, b) => a.year - b.year);

    return (
        <div className="max-w-[800px] mx-auto p-6 bg-white shadow-lg my-10 rounded-lg">
            <div className="h-[600px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                        data={processedData}
                        margin={{ top: 20, right: 80, left: 20, bottom: 20 }}
                    >
                        <CartesianGrid 
                            stroke="#d1d5db" 
                            vertical={true} 
                            horizontal={true} 
                            strokeDasharray="5 5"
                            strokeWidth={1}
                        />                        
                        
                        <YAxis
                            domain={[0, 500]}
                            ticks={[0, 100, 200, 300, 400, 500]}
                            tick={{ fontSize: 12, fill: "#4a5568" }}
                            tickLine={false}
                            axisLine={false}
                            label={{
                                value: "Electricity Generation (TWh)",
                                angle: -90,
                                position: "insideLeft",
                                offset: 15,
                                style: {
                                    textAnchor: "middle",
                                    fill: "#4A5568",
                                    fontSize: 14,
                                    fontWeight: "bold"
                                }
                            }}
                        />

                        <XAxis
                            dataKey="year"
                            tick={false}
                            tickLine={false}
                            axisLine={false}
                        />

                        <Tooltip content={<CustomTooltip />} />

                        {/* Area charts for historical data */}
                        {["coal", "gas", "hydro", "nuclear", "windSolar", "bio", "oil"].map((key) => (
                            <Area
                                key={`area-${key}`}
                                type="monotone"
                                dataKey={(d) => (d.type === 'historical' ? d[key] : null)}
                                name={key}
                                stackId="area"
                                stroke="none"
                                fill={COLORS[key]}
                                fillOpacity={0.9}
                                isAnimationActive={true}
                            />
                        ))}

                        {/* Bar for Delayed scenario */}
                        {["coal", "gas", "hydro", "nuclear", "windSolar", "bio", "oil"].map((key) => (
                            <Bar
                                key={`delayed-${key}`}
                                dataKey={(d) => (d.Delayed ? d.Delayed[key] : null)}
                                name={`Delayed ${key}`}
                                stackId="delayed"
                                barSize={40}
                                fill={COLORS[key]}
                                isAnimationActive={true}
                            />
                        ))}

                        {/* Bar for Ambition scenario */}
                        {["coal", "gas", "hydro", "nuclear", "windSolar", "bio", "oil"].map((key) => (
                            <Bar
                                key={`ambition-${key}`}
                                dataKey={(d) => (d.Ambition ? d.Ambition[key] : null)}
                                name={`Ambition ${key}`}
                                stackId="ambition"
                                barSize={40}
                                fill={COLORS[key]}
                                isAnimationActive={true}
                            />
                        ))}


                    </ComposedChart>
                </ResponsiveContainer>
            </div>

            {/* Enhanced legend */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold mb-3 text-gray-800">Energy Sources</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(COLORS).map(([key, color]) => (
                        <div key={key} className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: color }}></div>
                            <span className="text-sm font-medium capitalize text-gray-700">
                                {key === 'windSolar' ? 'Wind & Solar' : key}
                            </span>
                        </div>
                    ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-green-400 rounded"></div>
                            <span>Historical (Area Chart)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-gray-400 rounded"></div>
                            <span>Projected Scenarios (Bar Chart)</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ElectricityChart;
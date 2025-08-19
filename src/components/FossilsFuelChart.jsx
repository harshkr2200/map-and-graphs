import React from 'react';
import {
    ComposedChart, Area, Line, Bar, CartesianGrid,
    XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList, ReferenceLine
} from 'recharts';
import { FOSSIL_FUEL_DATA } from '../data/data';

// Transform data for a specific fuel type from the consolidated data
const transformData = (fuelType) => {
    return FOSSIL_FUEL_DATA.map(item => ({
        year: item.year,
        historical: item[fuelType].historical,
        netZero: item[fuelType].netZero,
        businessAsUsual: item[fuelType].businessAsUsual,
        highAmbition: item[fuelType].highAmbition,
        delayedTransition: item[fuelType].delayedTransition
    }));
};

const FuelChart = ({ data, title, colors, showYAxis }) => {
    return (
        <div className="w-full">
            <h2 className="text-xs font-semibold mx-0 text-center bg-gray-200 border border-gray-300 p-1">{title}</h2>
            <ResponsiveContainer width="100%" height={200} className="min-h-[200px]">
                <ComposedChart
                    data={data}
                    margin={{ top: 3, right: 2, left: 5, bottom: 10 }}
                    barGap={0}
                    barCategoryGap={0}
                >
                    <CartesianGrid stroke="#cbd5e0" />

                    <XAxis
                        dataKey="year"
                        ticks={[2000, 2010, 2020, 2030, 2035]}
                        padding={{ left: 2 }}
                        interval={0}
                        tick={{ fontSize: 6 }}
                        tickFormatter={(value) => {
                            // Show last 2 digits for years >= 2030
                            if (value >= 2030) return value.toString().slice(-2);
                            return value; // Show full year for other years
                        }}
                    />
                    {/* <YAxis
                        hide={!showYAxis}
                        ticks={[0, 5, 10, 15]}
                        domain={[0, 15]}
                        tick={{ fontSize: 10, }}
                        label={{
                            value: "Fossils Energy production and use EJ/yr",
             `               angle: -90,
                            position: "insideLeft",
                            offset: 5,
                            style: { textAnchor: "middle", fontSize: 12 },
                        }}
                    /> */}
                    <Tooltip
                        formatter={(value) =>
                            value != null && !isNaN(value) ? [value.toFixed(1), "Gt CO₂"] : ["N/A", ""]
                        }
                        labelFormatter={(label) => `Year: ${label}`}
                        contentStyle={{ fontSize: '10px' }}
                    />

                    {/* Area charts */}
                    <Area
                        type="monotone"
                        dataKey="netZero"
                        stackId="area"
                        fill={colors.NET_ZERO}
                        stroke="none"
                        name="Net Zero Scenario"
                    />
                    <Area
                        type="monotone"
                        dataKey="businessAsUsual"
                        stackId="area"
                        fill={colors.BUSINESS_AS_USUAL}
                        fillOpacity={1}
                        stroke="none"
                        name="Business as Usual"
                    />
                    {/* Historical line */}
                    <Line
                        type="monotone"
                        dataKey="historical"
                        stroke="#333"
                        strokeWidth={2}
                        strokeDasharray="6 6"
                        dot={false}
                        name="Historical"
                    />

                    {/* Bar charts */}
                    <Bar
                        dataKey="highAmbition"
                        fill={colors.NET_ZERO}
                        barSize={10}
                        name="High Ambition Scenario"
                        label={title === "Coal" ? {
                            position: 'top',
                            content: ({ value, x, y, width, index }) => {
                                if (!value) return null;
                                return (
                                    <text
                                        x={x + width / 2}
                                        y={y - 8}
                                        fill="#000"
                                        fontSize={6}
                                        textAnchor="top"
                                        transform={`rotate(-90, ${x + width / 2}, ${y - 8})`}
                                        dominantBaseline="middle"
                                    >
                                        High Ambition
                                    </text>
                                );
                            }
                        } : null}
                    />

                    <Bar
                        dataKey="delayedTransition"
                        fill={colors.BUSINESS_AS_USUAL}
                        barSize={10}
                        name="Delayed Transition"
                        isAnimationActive={false}
                        label={title === "Coal" ? {
                            position: 'top',
                            content: ({ value, x, y, width, payload }) => {
                                if (!value) return null;
                                return (
                                    <text
                                        x={x + width / 2}
                                        y={y - 8}
                                        fill="#000"
                                        fontSize={6}
                                        textAnchor="top"
                                        transform={`rotate(-90, ${x + width / 2}, ${y - 8})`}
                                        dominantBaseline="middle"
                                    >
                                        Delayed Transition
                                    </text>
                                );
                            }
                        } : null}
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};

const FossilsFuelChart = () => {
    // Use the new consolidated data format
    const coalData = transformData('coal');
    const gasData = transformData('gas');
    const oilData = transformData('oil');

    // Colors configuration
    const colors = {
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
    };

    return (
        <div className="max-w-[600px] mx-auto bg-white rounded-md grid grid-cols-3 mt-10 gap-1">
            <FuelChart data={coalData} title="Coal" colors={colors.COAL} showYAxis />
            <FuelChart data={gasData} title="Gas" colors={colors.GAS} />
            <FuelChart data={oilData} title="Oil" colors={colors.OIL} />
        </div>
    );
};

export default FossilsFuelChart;
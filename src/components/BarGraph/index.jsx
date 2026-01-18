import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: "JAN'24", 'T-Mobile': 12, 'AT&T': 68, Verizon: 15, Others: 5 },
  { name: "FEB'24", 'T-Mobile': 20, 'AT&T': 56, Verizon: 10, Others: 8 },
  { name: "MAR'24", 'T-Mobile': 21, 'AT&T': 66, Verizon: 10, Others: 3 },
  { name: "APR'24", 'T-Mobile': 18, 'AT&T': 44, Verizon: 28, Others: 10 },
  { name: "MAY'24", 'T-Mobile': 30, 'AT&T': 45, Verizon: 15, Others: 10 },
  { name: "JUN'24", 'T-Mobile': 32, 'AT&T': 57, Verizon: 5, Others: 6 },
  { name: "JUL'24", 'T-Mobile': 40, 'AT&T': 52, Verizon: 5, Others: 3 },
];

const COLORS = {
  'T-Mobile': '#D60C81',
  'AT&T': '#56B1FF',
  Verizon: '#F29E97',
  Others: '#C8C8C8',
};
const PERCENT_CHANGE = {
  'T-Mobile': '+2.3%',
  'AT&T': '+1.3%',
  Verizon: '+0.4%',
  Others: '+1.6%',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: 'white',
          border: '1px solid #ccc',
          borderRadius: '6px',
          padding: '10px',
          fontSize: '10px',
          color: '#333',
          minWidth: '150px',
        }}
      >
        <strong>{label}</strong>
        <ul style={{ padding: 0, margin: '6px 0', listStyle: 'none' }}>
          {payload.map((item) => (
            <li
              key={item.name}
              style={{
                marginBottom: '4px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: item.color,
                  display: 'inline-block',
                  marginRight: '6px',
                }}
              ></span>
              <span style={{ marginRight: '4px' }}>{item.name}:</span>
              <strong>{item.value}%</strong>
              <span style={{ color: 'green', marginLeft: '6px' }}>
                {PERCENT_CHANGE[item.name]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return null;
};

const CustomLegend = () => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 15,
        marginTop: '3px',
      }}
    >
      <LegendItem color="#D60C81" label="T-MOBILE" />
      <LegendItem color="#56B1FF" label="AT&T" />
      <LegendItem color="#F29E97" label="VERIZON" />
      <LegendItem color="#C8C8C8" label="OTHERS" />
    </div>
  );
};
const LegendItem = ({ color, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
    <div
      style={{
        minWidth: 10,
        height: 10,
        gap: 5,
        borderRadius: '50%',
        backgroundColor: color,
        marginRight: 2,
      }}
    />
    <span style={{ fontSize: 11, fontWeight: 'bold', color: '#333' }}>
      {label}
    </span>
  </div>
);

const MarketShareChart = () => {
  return (
    <div
      style={{
        marginTop: '20px',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ height: 180, width: '90%' }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{ bottom: 8 }}
            stackOffset="expand"
            barSize={20}
          >
            <CartesianGrid strokeDasharray="" vertical="false" />
            <XAxis dataKey="name" tickLine={false} fontSize={12} />
            <YAxis
              tickFormatter={(val) => `${(val * 100).toFixed(0)}%`}
              domain={[0, 1]}
              tickLine={false}
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="T-Mobile"
              stackId="a"
              fill={COLORS['T-Mobile']}
              name="T-Mobile"
            />
            <Bar dataKey="AT&T" stackId="a" fill={COLORS['AT&T']} name="AT&T" />
            <Bar
              dataKey="Verizon"
              stackId="a"
              fill={COLORS.Verizon}
              name="Verizon"
            />
            <Bar
              dataKey="Others"
              stackId="a"
              fill={COLORS.Others}
              name="Others"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <CustomLegend />
    </div>
  );
};

export default MarketShareChart;

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from "recharts";

const data = [
  { month: "JUL '23", verizon: 9, tmobile: 6, "AT&T": 20 },
  { month: "AUG '23", verizon: 8.5, tmobile: 6.5, "AT&T": 19.5 },
  { month: "SEP '23", verizon: 8.7, tmobile: 7, "AT&T": 19.7 },
  { month: "OCT '23", verizon: 9.9, tmobile: 8, "AT&T": 21 },
  { month: "NOV '23", verizon: 14, tmobile: 8.5, "AT&T": 22.5 },
  { month: "DEC '23", verizon: 16, tmobile: 9, "AT&T": 23 },
  { month: "JAN '24", verizon: 15, tmobile: 9.9, "AT&T": 24 },
  { month: "FEB '24", verizon: 13, tmobile: 10, "AT&T": 24.5 },
  { month: "MAR '24", verizon: 12, tmobile: 10.1, "AT&T": 24.8 },
  { month: "APR '24", verizon: 16, tmobile: 10, "AT&T": 25 },
  { month: "MAY '24", verizon: 18, tmobile: 12, "AT&T": 26 },
  {
    month: "JUN '24",
    verizon: 20,
    tmobile: 13,
    "AT&T": 27,
    verizonChange: "+1.2",
    tmobileChange: "+1.3",
    attChange: "-0.4"
  },
  {
    month: "JUL '24",
    verizon: 21,
    tmobile: 14,
    "AT&T": 28,
    dashed: true
  }
];


const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const changes = payload[0].payload;

    return (
      <div
        style={{
          background: "#fff",
          border: "1px solid #ccc",
          padding: 12,
          borderRadius: 8,
          fontFamily: "sans-serif",
          
          minWidth: 180,
        }}
      >
        <div style={{ fontWeight: "bold", marginBottom: 8 }}>{label}</div>

        {/* Verizon */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#ff7f50",
              display: "inline-block",
              marginRight: 1,
            }}
          />
          <span style={{ flex: 1 }}>Verizon</span>
          <span style={{ fontWeight: "bold", marginRight: 4 }}>{changes.verizon} ms</span>
          <span style={{ color: "green" }}>{changes.verizonChange}</span>
        </div>

        {/* T-Mobile */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#e91e63",
              display: "inline-block",
              marginRight: 1,
            }}
          />
          <span style={{ flex: 1 }}>T-Mobile</span>
          <span style={{ fontWeight: "bold", marginRight: 4 }}>{changes.tmobile} ms</span>
          <span style={{ color: "green" }}>{changes.tmobileChange}</span>
        </div>

        {/* AT&T */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#2196f3",
              display: "inline-block",
              marginRight: 1,
            }}
          />
          <span style={{ flex: 1 }}>AT&T</span>
          <span style={{ fontWeight: "bold", marginRight: 4 }}>{changes["AT&T"]} ms</span>
          <span style={{ color: "red" }}>{changes.attChange}</span>
        </div>
      </div>
    );
  }

  return null;
};

const CustomLegend = () => {
  const items = [
    { name: "VERIZON", color: "#ff7f50" },
    { name: "T-MOBILE", color: "#e91e63" },
    { name: "AT&T", color: "#2196f3" },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 24,
        marginTop: 16,
      }}
    >
      {items.map((item) => (
        <div key={item.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: item.color,
            }}
          />
          <span style={{ fontSize: 12, fontWeight: "bold", color: "#333" }}>{item.name}</span>
        </div>
      ))}
    </div>
  );
};


export default function LineChart() {
  return (
    <div className="Graph">
      
        <LineChart width={800} height={400} data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="" vertical={false}/>
          <XAxis dataKey="month" tick={{ fontSize: 10, fontFamily: "Poppins",}} tickLine={false}
/>
          <YAxis domain={[0, 30]} tick={{ fontSize: 10, fontFamily: "Poppins",} }label={{
    value: 'ms',
    angle: -90,
    position: 'insideLeft',
    style: { fill: '#999', fontSize: 15 ,fontWeight: "bold"} 
  }} tickLine={false}
/>
          <Tooltip content={<CustomTooltip />} />
          

          
          <ReferenceLine x="JUN '24" stroke="black" strokeDasharray="3 3" />

         
          <Line
            type="monotone"
            dataKey="verizon"
            stroke="#ff7f50"
            strokeWidth={2}
            dot={{ r: 3 }}
            strokeDasharray={(entry) => (entry.dashed ? "5 5" : "0")}
            dot={(props) =>
              props.payload.month === "JUL '24" ? null : <circle {...props}/>
            }
          />
         
          
          <Line
            type="monotone"
            dataKey="tmobile"
            stroke="#e91e63"
            strokeWidth={2}
            dot={{ r: 3 }}
            strokeDasharray={(entry) => (entry.dashed ? "5 5" : "0")}
            dot={(props) =>
              props.payload.month === "JUL '24" ? null : <circle {...props}/>
            }
          />

          
          <Line
            type="monotone"
            dataKey="AT&T"
            stroke="#2196f3"
            strokeWidth={2}
            strokeDasharray={(entry) => (entry.dashed ? "5 5" : "0")}
            dot={(props) =>
              props.payload.month === "JUL '24" ? null : <circle {...props}/>
            }
          />
        </LineChart>
      <CustomLegend align="center"/>
    </div>
  );
}

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';

const PieChartComponent = () => {
  const title = 'AVERAGE COST';
  const date = "Sep '24";
  const totalValue = '$24.1';
  const totalUnit = 'M';
  const totalChange = '+$2.1M';
  const data = [
    { name: 'Used', value: 15 },
    { name: 'Remaining', value: 85 },
  ];
  const colors = ['#F4C16F', '#66C3FA'];

  return (
    <div
      style={{
        background: '#fff',
        margin: 20,
        fontFamily: 'Arial, sans-serif',
        minWidth: 0,
      }}
    >
      <div style={{ width: '100%', height: 160 ,minWidth: 0}}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={70}
              startAngle={-270}
              endAngle={90}
              dataKey="value"
              
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
              <Label
                position="center"
                content={() => (
                  <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan x="50%" dy="-1em" fontSize="12" fill="#999">
                      Total
                    </tspan>
                    <tspan
                      x="50%"
                      dy="1.2em"
                      fontSize="22"
                      fontWeight="bold"
                      fill="#000"
                    >
                      {totalValue}
                    </tspan>
                    <tspan dy="0.1em" fontSize="15" fill="#999">
                      {totalUnit}
                    </tspan>
                  </text>
                )}
              />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',

          marginTop: '3px',
        }}
      >
        <div>
          <div style={{ fontWeight: 'bold', color: '#334', fontSize: '10px' }}>
            {title}
          </div>
          <div style={{ fontSize: '12px', color: '#888' }}>{date}</div>
        </div>
        <div>
          <div style={{ fontSize: '10px', color: '#888' }}>Total</div>
          <span style={{ fontWeight: 'bold', color: '#000' }}>
            {totalValue}
          </span>
          <span style={{ color: '#000', fontSize: '13px' }}> {totalUnit}</span>
          <span style={{ color: 'red', fontSize: '10px' }}>{totalChange}</span>
        </div>
      </div>
    </div>
  );
};

export default PieChartComponent;

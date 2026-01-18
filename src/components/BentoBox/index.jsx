import './styles.css';
import { useState, useEffect } from 'react';
import BoxText from './BoxText.jsx';
import { Box, Column, Container } from './Box.styled';
import LineGraph from '../LineGraph';
import Insights from './Insights';
import MarketShareChart from '../BarGraph';
import PieChartComponent from '../PieChart';

export default function BentoBox({ dimensions }) {
  const [isOpen, setIsOpen] = useState([0, 0]);
  const getWindowWidth = () => window.innerWidth;

  const [windowWidth, setWindowWidth] = useState(getWindowWidth());

  useEffect(() => {
    const handleResize = () => setWindowWidth(getWindowWidth());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const boxText = [
    [
      {
        normal: {
          header: 'COST',
          icon: '',
          component: (
            <Insights
              text="$24.0K"
              unit="/Day"
              subunit="Run Rate"
              extra="$0.40"
              unit1="/instance HR"
              view="normal"
            />
          ),
        },
        shrinked: {
          header: 'COST',
          icon: '',
          component: (
            <Insights
              header="COST"
              icon=""
              text="$24.0K"
              unit="/Day"
              subunit="Run Rate"
              view="shrinked"
            />
          ),
        },
        expanded: {
          header: 'COST',
          icon: '',
          component: <LineGraph />,
        },
      },
      {
        normal: {
          header: 'MONITORING',
          icon: '',
          component: (
            <Insights
              text="3.4M"
              unit="Requests"
              subunit="Last 5 hours 30 minutes"
              value1="3,412"
              label="Unique Visitors"
              view="normal"
            />
          ),
        },
        shrinked: {
          header: 'MONITORING',
          icon: '',
          component: (
            <Insights
              header="MONITORING"
              icon=""
              value1="3,412"
              label="Unique Visitors"
              text="3.4M"
              unit="Requests"
              subunit="Last 5 hours 30 minutes"
              view="shrinked"
            />
          ),
        },
        expanded: {
          header: 'MONITORING',
          icon: '',
          component: <MarketShareChart />,
        },
      },
    ],
    [
      {
        normal: {
          header: 'INVENTORY',
          icon: '',
          component: (
            <Insights
              text="6.5K"
              unit="Current"
              subunit="Instances"
              value1="25.0K"
              label="Unique Last 30 days"
              view="normal"
            />
          ),
        },
        shrinked: {
          header: 'INVENTORY',
          icon: '',
          component: (
            <Insights
              header="INVENTORY"
              icon=""
              text="6.5K"
              unit="Current"
              subunit="Instances"
              value1="25.0K"
              label="Unique Last 30 days"
              view="shrinked"
            />
          ),
        },
        expanded: {
          header: 'INVENTORY',
          icon: '',
          component: <PieChartComponent />,
        },
      },
      {
        normal: {
          header: 'UTILIZATION',
          icon: 'FaChartPie',
          component: <Insights text="39%" unit2="Overall" view="normal" />,
        },
        shrinked: {
          header: 'UTILIZATION',
          icon: 'FaChartPie',
          component: (
            <Insights
              header="UTILIZATION"
              icon=""
              text="39%"
              unit2="Overall"
              view="shrinked"
            />
          ),
        },
        expanded: {
          header: 'UTILIZATION',
          icon: 'FaChartPie',
          component: <Insights text="39%" unit2="Overall" view="expanded" />,
        },
      },
    ],
    [
      {
        normal: {
          header: 'COMPLIANCE',
          icon: 'FaCheckCircle',
          component: (
            <Insights
              text="99.82%"
              unit="Compliance"
              subunit="All Apps"
              value1="58"
              label="Rules"
              view="normal"
            />
          ),
        },
        shrinked: {
          header: 'COMPLIANCE',
          icon: 'FaCheckCircle',
          component: (
            <Insights
              header="COMPLIANCE"
              icon=""
              text="99.82%"
              unit="Compliance"
              subunit="All Apps"
              value1="58"
              label="Rules"
              view="shrinked"
            />
          ),
        },
        expanded: {
          header: 'COMPLIANCE',
          icon: 'FaCheckCircle',
          component: (
            <Insights unit3="All Apps" text="99.82%" view="expanded" />
          ),
        },
      },
      {
        normal: {
          header: 'STORAGE',
          icon: 'FaDatabase',
          component: <Insights text="4.15" unit2="PB In Use" view="normal" />,
        },
        shrinked: {
          header: 'STORAGE',
          icon: 'FaDatabase',
          component: (
            <Insights
              header="STORAGE"
              icon=""
              text="4.15"
              unit2="PB In Use"
              view="shrinked"
            />
          ),
        },
        expanded: {
          header: 'STORAGE',
          icon: 'FaDatabase',
          component: <Insights text="4.15" unit2="PB In Use" view="expanded" />,
        },
      },
    ],
  ];

  const rows = 2;
  const cols = 3;

  const grid = Array.from({ length: cols }, (_, c) =>
    Array.from({ length: rows }, (_, r) => [r, c])
  );

  return (
    <Container>
      {grid.map((col, colIdx) => (
        <Column key={colIdx}>
          {col.map(([r, c]) => {
            const isExpanded = isOpen[0] === r && isOpen[1] === c;
            const isShrinked = isOpen[1] === c && !isExpanded;
            const isNormal = !isExpanded && !isShrinked;

            const content = boxText[c][r];
            let classType = 'normal';
            let textType = 'normal';

            const isMobile = windowWidth <= 768;

            if (isMobile) {
              if (isOpen[0] === r && isOpen[1] === c) {
                classType = 'isExpanded';
                textType = 'expanded';
              } else {
                classType = 'isShrinked';
                textType = 'shrinked';
              }
            } else {
              if (isOpen[0] === r && isOpen[1] === c) {
                classType = 'isExpanded';
                textType = 'expanded';
              } else if (isOpen[1] === c) {
                classType = 'isShrinked';
                textType = 'shrinked';
              } else {
                classType = 'normal';
                textType = 'normal';
              }
            }
            const { width, height, mobileWidth, mobileHeight  } = dimensions[textType];
            return (
              <Box
                key={`${r}-${c}`}
                className={classType}
                onClick={() => setIsOpen([r, c])}
                $width={width}
                $height={height}
                $mobileWidth={mobileWidth}
                $mobileHeight={mobileHeight}
              >
                <BoxText type={textType} data={content[textType]} />
              </Box>
            );
          })}
        </Column>
      ))}
    </Container>
  );
}

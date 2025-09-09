import  { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import "./endyear.scss";

const Endyear = () => {
  const chartRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const data = {
        labels: [
          'oil', 'oil', 'consumption', 'market', 'gdp', 'war', 'production', 'export', 'battery', 'biofuel',
          'policy', 'economy', 'robot', 'growth', 'energy', 'other'
        ],
        
        datasets: [
          {
            label: 'Intencity',
            data: [2010,2011,2008,2003,2007,2012,2014,2005,2015,2019,2023,2024,1999,1990,2013,2018,2022],
            backgroundColor: [
              'rgb(255, 99, 132)', // Red
              'rgb(54, 162, 235)', // Blue
              'rgb(75, 192, 192)', // Green
              'rgb(255, 206, 86)', // Yellow
              'rgb(153, 102, 255)', // Purple
              'rgb(255, 159, 64)', // Orange
              'rgb(128, 0, 128)', // Purple
              'rgb(0, 0, 139)', // Dark Blue
              'rgb(0, 128, 0)', // Green
              'rgb(255, 10, 20)', // Red-Orange
              'rgb(0, 139, 139)', // Teal
              'rgb(139, 0, 139)', // Purple
              'rgb(0, 0, 0)', // Black
              'rgb(139, 69, 19)', // Brown
              'rgb(0, 255, 0)', // Bright Green
              'rgb(255, 0, 255)', // Pink
            ],
            borderColor: 'white',
            borderWidth: 1,
          },
        ],
      };

      const options = {
        responsive: true,
        maintainAspectRatio: false,
        color:"White",
        scales: {
          x: {
            beginAtZero: true,
            ticks: {
              color: 'white', 
            },
          },
          y: {
            beginAtZero: true,
            ticks: {
              color: 'white', 
            },
          },
        },
        backgroundColor: 'lightgray',
      };

      const myChart = new Chart(chartRef.current, {
        type:'line',
        data: data,
        options: options,
      });

      return () => {
        myChart.destroy();
      };
    }
  }, []);

  return (
    <div className='intencity'>
        Top Sector wise End Year
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default Endyear;

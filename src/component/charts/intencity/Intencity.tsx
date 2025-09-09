import  { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import "./intencity.scss";

const BarChart = () => {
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
            data: [1, 6, 8, 6, 3, 1, 4, 5, 8, 5, 8, 7, 6, 5, 6, 6],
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
        Top 10 topic by intensity 
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default BarChart;

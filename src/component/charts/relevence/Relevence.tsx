import  { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
const Relevence = () => {
    const chartRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
      if (chartRef.current) {
        const data = {
          labels: [
            'oil', 'oil', 'consumption', 'market', 'gdp', 'war', 'production', 'export', 'battery', 'biofuel',
            'policy'
          ],
          
          datasets: [
            {
              label: 'Relevence',
              data: [1, 6, 8, 6, 3, 1, 4, 5, 8, 5, 8],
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
          type:'bar',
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
          topic by Relevence 
        <canvas ref={chartRef}></canvas>
      </div>
    );
  };

export default Relevence

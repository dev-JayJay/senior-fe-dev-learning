import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
// import { RechartsDevtools } from '@recharts/devtools';

interface ChartData {
    name: string;
    uv: number;
    pv: number;
    amt: number;
}

interface ChartProps {
    data: ChartData[];
}

// #endregion
const SimpleAreaChart: React.FC<ChartProps> = ({data}) => {
  return (
    <AreaChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 20,
        right: 0,
        left: 0,
        bottom: 0,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis width="auto" />
      <Tooltip />
      <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
      {/* <RechartsDevtools /> */}
    </AreaChart>
  );
};

export default SimpleAreaChart;
import { Bar, BarChart, XAxis, YAxis } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

// #region Sample data
const data = [
  {
    name: 'User',
    uv: 400,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Product',
    uv: 300,
    pv: 4567,
    amt: 2400,
  },
  {
    name: 'Category',
    uv: 300,
    pv: 1398,
    amt: 2400,
  },
  {
    name: 'user exit',
    uv: 200,
    pv: 9800,
    amt: 2400,
  },
  {
    name: 'user',
    uv: 278,
    pv: 3908,
    amt: 2400,
  },
];

const margin = {
  top: 20,
  right: 30,
  left: 20,
  bottom: 25,
};
// #endregion

const Chart = (value)=> {
  return `*${value}*`;
};

const renderCustomBarLabel = ({ x, y, width, value }) => {
  return <text x={x + width / 2} y={y} fill="#666" textAnchor="middle" dy={-6}>{`value: ${value}`}</text>;
};

export default function CustomizeLabels() {
  return (
    <BarChart width={600} height={300} data={data} margin={margin}>
      <XAxis
        dataKey="name"
        tickFormatter={Chart}
        label={{ position: 'insideBottomRight', value: 'XAxis title', offset: -10 }}
      />
      <YAxis label={{ position: 'insideTopLeft', value: 'YAxis title', angle: -90, dy: 60 }} />
      <Bar dataKey="uv" fill="#8884d8" label={renderCustomBarLabel} />
      <RechartsDevtools />
    </BarChart>
  );
}
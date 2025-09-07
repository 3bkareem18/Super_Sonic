import './Analytics.css'
import {
    XAxis,
    CartesianGrid,
    Tooltip,
    BarChart,
    Legend,
    Bar,
    PieChart,
    Pie,
    LineChart,
    YAxis,
    Line,
} from 'recharts';



const Analytics = ({chart_i , chart_ii , chart_iii}) => {
    const data = [
  {
    "name": "Page A",
    "Earnings": 4000,
    "Costumers": 2400
  },
  {
    "name": "Page B",
    "Earnings": 3000,
    "Costumers": 1398
  },
  {
    "name": "Page C",
    "Earnings": 2000,
    "Costumers": 9800
  },
  {
    "name": "Page D",
    "Earnings": 2780,
    "Costumers": 3908
  },
  {
    "name": "Page E",
    "Earnings": 1890,
    "Costumers": 4800
  },
  {
    "name": "Page F",
    "Earnings": 2390,
    "Costumers": 3800
  },
  {
    "name": "Page G",
    "Earnings": 3490,
    "Costumers": 4300
  }
];
    const data02 = [
  {
    "name": "Page A",
    "uv": 4000,
    "pv": 2400,
    "amt": 2400
  },
  {
    "name": "Page B",
    "uv": 3000,
    "pv": 1398,
    "amt": 2210
  },
  {
    "name": "Page C",
    "uv": 2000,
    "pv": 9800,
    "amt": 2290
  },
  {
    "name": "Page D",
    "uv": 2780,
    "pv": 3908,
    "amt": 2000
  },
  {
    "name": "Page E",
    "uv": 1890,
    "pv": 4800,
    "amt": 2181
  },
  {
    "name": "Page F",
    "uv": 2390,
    "pv": 3800,
    "amt": 2500
  },
  {
    "name": "Page G",
    "uv": 3490,
    "pv": 4300,
    "amt": 2100
  }
];
    const data03 = [
  {
    "name": "Group A",
    "value": 400
  },
  {
    "name": "Group B",
    "value": 300
  },
  {
    "name": "Group C",
    "value": 300
  },
  {
    "name": "Group D",
    "value": 200
  },
  {
    "name": "Group E",
    "value": 278
  },
  {
    "name": "Group F",
    "value": 189
  }
];
    const data04 = [
  {
    "name": "Group A",
    "value": 2400
  },
  {
    "name": "Group B",
    "value": 4567
  },
  {
    "name": "Group C",
    "value": 1398
  },
  {
    "name": "Group D",
    "value": 9800
  },
  {
    "name": "Group E",
    "value": 3908
  },
  {
    "name": "Group F",
    "value": 4800
  }
];

  return (
    <div className='analytics'>
        {chart_i && 
        <>
        {/* <header>
            <span className='Costumers'>Subscribers:</span>
            <span className='earnings'>Earnings:</span>
        </header> */}
        <BarChart width={270} height={230} data={data}>
        <CartesianGrid strokeDasharray="100 10" />
        <XAxis dataKey="name" />
        <Tooltip />
        <Legend />
        <Bar dataKey="Earnings" fill="#8884d8" />
        <Bar dataKey="Costumers" fill="#82ca9d" />
        </BarChart></>}

        {chart_ii && 
        <LineChart width={300} height={260} data={data02}
  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Line type="monotone" dataKey="uv" stroke="#8884d8" />
  <Line type="monotone" dataKey="pv" stroke="#82ca9d" />
        </LineChart>}

        {chart_iii && 
        <PieChart width={270} height={290}>
        <Pie data={data03} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={50} fill="#8884d8" />
        <Pie data={data04} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#82ca9d" label />
        </PieChart>}

    </div>
  )
}

export default Analytics
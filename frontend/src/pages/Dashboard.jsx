import { Link } from 'react-router-dom';

function Dashboard() {

  return (
    <div>

      <h1>Dashboard</h1>

      <Link to='/students'>
        View Students
      </Link>

    </div>
  );

}

export default Dashboard;

import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div>

      {/* Navbar */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#160e30',
        padding: '15px 30px',
        color: 'white'
      }}>

        <h2>Task Manager</h2>

        <div style={{ display: 'flex', gap: '20px' }}>

          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              color: 'white',
              textDecoration: 'none',
              padding: '10px 15px',
              borderRadius: '5px',
              backgroundColor: isActive ? '#7e6ac7' : 'transparent'
            })}
          >
            Home
          </NavLink>

          <NavLink
            to="/tasks"
            style={({ isActive }) => ({
              color: 'white',
              textDecoration: 'none',
              padding: '10px 15px',
              borderRadius: '5px',
              backgroundColor: isActive ? '#7e6ac7' : 'transparent'
            })}
          >
            Tasks
          </NavLink>

        </div>

      </nav>

      {/* Page Content */}
      <div style={{
        padding: '30px',
        backgroundColor: '#f1f5f9',
        minHeight: '100vh'
      }}>

        <Outlet />

      </div>

    </div>
  );
}

export default Layout;

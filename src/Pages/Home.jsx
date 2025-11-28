import { useState } from 'react';
import Header from '../components/Header';
import SideBar from '../components/SideBar';
import Dashboard from './Dashboard';

export default function Home() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-visible">
  <SideBar collapsed={collapsed} />
  <div className="flex-1 flex flex-col">
    <Header onMenuClick={() => setCollapsed(!collapsed)} />
    <div className="flex-1 bg-[#FAF9F9] overflow-auto">
      <Routes>
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </div>
    <Footer />
  </div>
</div>

  );
}

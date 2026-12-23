import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import CustomCursor from '../components/common/CustomCursor'

function MainLayout() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default MainLayout

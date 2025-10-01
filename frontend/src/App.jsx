
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard/Dashboard'
import ManagerDashboard from './pages/Dashboard/ManagerDashboard'
import StoneImport from './pages/Stones/StoneImport'
import StoneManagement from './pages/Stones/StoneManagement'
import WorkerManagement from './pages/Workers/WorkerManagement'
import ReturnStones from './pages/Workers/ReturnStones'
import ProcessManagement from './pages/Process/ProcessManagement'
import QualityManagement from './pages/Quality/QualityManagement'
import GemologyComparison from './pages/Gemology/GemologyComparison'
import GIAUpload from './pages/Gemology/GIAUpload'
import DeliveryCertificates from './pages/Delivery/DeliveryCertificates'
import BackupManagement from './pages/Backup/BackupManagement'
import ReportsCenter from './pages/Reports/ReportsCenter'
import Login from './pages/Auth/Login'
import ReworkManagement from './pages/Quality/ReworkManagement'
import ProductionFileManagement from './pages/ProductionFiles/ProductionFileManagement'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      <Layout>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Dashboard />
              </motion.div>
            } />
            <Route path="/dashboard/manager" element={<ManagerDashboard />} />
            <Route path="/stones/import" element={<StoneImport />} />
            <Route path="/stones/manage" element={<StoneManagement />} />
                <Route path="/workers" element={<WorkerManagement />} />
                <Route path="/workers/return" element={<ReturnStones />} />
                <Route path="/process" element={<ProcessManagement />} />
            <Route path="/quality" element={<QualityManagement />} />
            <Route path="/gemology/comparison" element={<GemologyComparison />} />
            <Route path="/gemology/upload" element={<GIAUpload />} />
            <Route path="/delivery" element={<DeliveryCertificates />} />
            <Route path="/backup" element={<BackupManagement />} />
            <Route path="/reports" element={<ReportsCenter />} />
            <Route path="/rework" element={<ReworkManagement />} />
            <Route path="/production-files" element={<ProductionFileManagement />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </div>
  )
}

export default App
import { useState } from 'react'
import type { Role } from './types'
import RoleSwitcher from './components/RoleSwitcher'
import EmployeeScreen from './screens/EmployeeScreen'
import ManagerScreen from './screens/ManagerScreen'
import ExecutiveScreen from './screens/ExecutiveScreen'

export default function App() {
  const [role, setRole] = useState<Role>('employee')

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      <RoleSwitcher current={role} onChange={setRole} />
      <main className="flex-1 overflow-hidden flex flex-col">
        {role === 'employee'  && <EmployeeScreen />}
        {role === 'manager'   && <ManagerScreen />}
        {role === 'executive' && <ExecutiveScreen />}
      </main>
    </div>
  )
}

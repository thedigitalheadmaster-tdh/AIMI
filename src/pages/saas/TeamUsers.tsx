import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { UserPlus, Trash2 } from 'lucide-react'

type Role = 'admin' | 'analyst' | 'viewer'
type Status = 'active' | 'invited'

interface User {
  id: string
  name: string
  email: string
  role: Role
  status: Status
}

const initialUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'john@company.com', role: 'admin', status: 'active' },
  { id: '2', name: 'Jane Smith', email: 'jane@company.com', role: 'analyst', status: 'active' },
  { id: '3', name: 'Bob Wilson', email: 'bob@company.com', role: 'analyst', status: 'invited' },
  { id: '4', name: 'Alice Brown', email: 'alice@company.com', role: 'viewer', status: 'active' },
]

const roleColors = {
  admin: 'bg-purple-500/20 text-purple-400',
  analyst: 'bg-blue-500/20 text-blue-400',
  viewer: 'bg-gray-500/20 text-gray-400',
}

export function TeamUsers() {
  const [users, setUsers] = useState(initialUsers)

  const removeUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id))
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-mono font-bold">Team & Users</h1>
          <p className="text-muted-foreground">Manage your team members</p>
        </div>
        <Button onClick={() => alert('Invite user modal would open here')}>
          <UserPlus className="w-4 h-4 mr-2" />
          Invite User
        </Button>
      </div>

      <Card className="bg-card/50 border-border">
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-muted-foreground border-b border-border">
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b border-border/50 hover:bg-accent/50">
                  <td className="p-4 font-medium">{user.name}</td>
                  <td className="p-4 text-muted-foreground">{user.email}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${roleColors[user.role]}`}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      user.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {user.status === 'active' ? 'Active' : 'Invited'}
                    </span>
                  </td>
                  <td className="p-4">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => removeUser(user.id)}
                      disabled={user.role === 'admin'}
                    >
                      <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-500" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
// apps/dashboard/pages/users.js
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Table, Button } from "antd";

export default function Users() {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    if (!loggedIn) {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (!loading) {
      fetch("/api/users")
        .then((res) => res.json())
        .then(setData)
        .catch(console.error);
    }
  }, [loading]);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn"); // remove login key
    router.push("/login"); // redirect to login
  };

  if (loading) return <p className="padded">Loading...</p>;

  const getStatusBadge = (status) => {
    return status === 'Active' ? 
      <span className="status-active">{status}</span> : 
      <span className="status-inactive">{status}</span>;
  };

  const getRoleBadge = (role) => {
    switch(role) {
      case 'Admin':
        return <span className="role-admin">{role}</span>;
      case 'Editor':
        return <span className="role-editor">{role}</span>;
      default:
        return <span className="role-user">{role}</span>;
    }
  };

  const columns = [
    { 
      title: "ID", 
      dataIndex: "id", 
      key: "id",
      render: (id) => <span style={{ fontWeight: '600', color: '#667eea' }}>#{id}</span>
    },
    { 
      title: "Name", 
      dataIndex: "name", 
      key: "name",
      render: (name) => <span style={{ fontWeight: '500', color: '#1e293b' }}>{name}</span>
    },
    { 
      title: "Email", 
      dataIndex: "email", 
      key: "email",
      render: (email) => <span style={{ color: '#64748b' }}>{email}</span>
    },
    { 
      title: "Role", 
      dataIndex: "role", 
      key: "role",
      render: (role) => getRoleBadge(role)
    },
    { 
      title: "Status", 
      dataIndex: "status", 
      key: "status",
      render: (status) => getStatusBadge(status)
    },
  ];

  return (
    <main>
      <div className="container">
        <div className="topbar">
          <h1>Users</h1>
          <Button onClick={handleLogout} type="primary">Logout</Button>
        </div>
        <div className="card">
          <Table 
            columns={columns} 
            dataSource={data} 
            rowKey="id" 
            pagination={false}
            style={{ borderRadius: '1rem', overflow: 'hidden' }}
          />
        </div>
      </div>
    </main>
  );
}

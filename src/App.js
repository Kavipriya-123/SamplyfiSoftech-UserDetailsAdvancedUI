import React, { useState, useEffect } from 'react';
import { Row, Col, Spin, message } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import UserCard from './components/UserCard';
import EditUserModal from './components/EditUserModal';
import axios from 'axios';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsers(response.data);
    } catch (error) {
      message.error('Failed to fetch users');
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalVisible(true);
  };

  const handleSave = (updatedUser) => {
    setUsers(users.map(user => 
      user.id === updatedUser.id ? updatedUser : user
    ));
    setIsModalVisible(false);
    setEditingUser(null);
    message.success('User updated successfully');
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingUser(null);
  };

  const handleDelete = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
    message.success('User deleted successfully');
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <Spin size="large" indicator={<UserOutlined spin />} />
      </div>
    );
  }

  return (
    <div >
      <div className="container-fluid">
        <Row gutter={[16, 16]}>
          {users.map(user => (
            <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
              <UserCard 
                user={user} 
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </Col>
          ))}
        </Row>
      </div>
      
      <EditUserModal
        user={editingUser}
        visible={isModalVisible}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}

export default App;
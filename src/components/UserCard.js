import React, { useState } from 'react';
import { Card, Avatar, Button, Popconfirm, message } from 'antd';
import { EditOutlined, DeleteOutlined, HeartOutlined, HeartFilled ,MailOutlined,PhoneOutlined,GlobalOutlined , } from '@ant-design/icons';

const UserCard = ({ user, onEdit, onDelete }) => {
  const [isLiked, setIsLiked] = useState(false);
  
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;
  
  const handleLike = () => {
    setIsLiked(!isLiked);
    message.success(isLiked ? 'Removed from favorites' : 'Added to favorites');
  };
  
  const handleDelete = () => {
    onDelete(user.id);
  };
  
  return (
    <Card className="user-card">
      <div className="avatar-container">
        <img 
          src={avatarUrl} 
          className="user-avatar"
        />
      </div>
      
      <div className="user-info">
        <h5>{user.name}</h5>
        <p className='card-para' ><strong><MailOutlined /></strong> {user.email}</p>
        <p className='card-para'><strong><PhoneOutlined /></strong> {user.phone}</p>
        <p className='card-para'><strong><GlobalOutlined /></strong> {user.website}</p>
      </div>
      <hr/>
      <div className="card-actions">
        <Button className='action-btn' style={{color:'red'}}
          icon={isLiked ? <HeartFilled /> : <HeartOutlined />}
          danger={isLiked}
          onClick={handleLike}
        >
        </Button>
        
        <Button  className='action-btn'
          icon={<EditOutlined />}
          onClick={() => onEdit(user)}
        >
        </Button>
        
        <Popconfirm
          title="Are you sure to delete this user?"
          onConfirm={handleDelete}
          okText="Yes"
          cancelText="No"
        >
          <Button className='action-btn'
            icon={<DeleteOutlined />}
            
          >
          </Button>
        </Popconfirm>
      </div>
    </Card>
  );
};

export default UserCard;
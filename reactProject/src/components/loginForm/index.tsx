import React from 'react';
import type { FormProps } from 'antd';
import { Button, Form, Input, Typography, Card, Divider } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useStyles } from './style/style';

const { Title, Text } = Typography;

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { styles } = useStyles();

  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    localStorage.setItem('token', 'token');
    console.log('Success:', values);
    navigate('/home');
  };

  return (
    <div className={styles.pageWrapper}>
      <Card className={styles.card}>
        {/* Header */}
        <div className={styles.header}>
      
          <Title level={3} className={styles.title}>
            Welcome back
          </Title>
          <Text type="secondary" style={{ fontSize: 14 }}>
            Sign in to your account to continue
          </Text>
        </div>

        <Form
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item<FieldType>
            label={<Text strong>Username</Text>}
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input
              prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
              placeholder="Enter your username"
              size="large"
              className={styles.input}
            />
          </Form.Item>

          <Form.Item<FieldType>
            label={<Text strong>Password</Text>}
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
              placeholder="Enter your password"
              size="large"
              className={styles.input}
            />
          </Form.Item>

     

          <Form.Item label={null} style={{ marginBottom: 16 }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              className={styles.submitButton}
            >
              Sign In
            </Button>
          </Form.Item>

          <Divider plain>
            <Text type="secondary" style={{ fontSize: 13 }}>
              or
            </Text>
          </Divider>

          <div className={styles.signupText}>
            <Text type="secondary" style={{ fontSize: 14 }}>
              Don't have an account?{' '}
              <a href="#" className={styles.signupLink}>
                Sign up
              </a>
            </Text>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default LoginForm;
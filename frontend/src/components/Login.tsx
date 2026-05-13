import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, message, Layout } from 'antd';
import { authApi } from '../api/auth';
import type { IUser } from '../types';

const { Title, Text } = Typography;

interface LoginProps {
  onLoginSuccess: (user: IUser) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const res = await authApi.login(values);
      message.success('登录成功');
      onLoginSuccess(res.data);
    } catch (error: any) {
      message.error(error.response?.data?.message || '登录失败，请检查用户名和密码');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-xl border-none rounded-2xl overflow-hidden" bodyStyle={{ padding: '40px' }}>
        <div className="text-center mb-8">
          <Title level={3} className="mb-2">场景地编快速搭建与智能编辑平台</Title>
          <Text type="secondary">请登录以继续使用智能编辑功能</Text>
        </div>

        <Form
          name="login"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="用户名" className="rounded-lg" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="密码" className="rounded-lg" />
          </Form.Item>

          <Form.Item className="mt-8">
            <Button type="primary" htmlType="submit" block loading={loading} className="h-12 font-semibold rounded-lg">
              立即登录
            </Button>
          </Form.Item>

         
        </Form>
      </Card>
    </Layout>
  );
};

export default Login;

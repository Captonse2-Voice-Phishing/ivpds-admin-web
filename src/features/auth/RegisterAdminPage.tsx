import { useMutation } from '@tanstack/react-query';
import { Alert, Button, Form, Input, Result } from 'antd';
import { Link } from 'react-router-dom';
import { authApi } from '@/api/auth';
import type { ApiError } from '@/api/errors';
import { passwordRules } from '@/auth/passwordRules';
import { applyFormErrors } from '@/lib/formErrors';
import { AuthCard } from './AuthCard';

interface FormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

/** Đăng ký tài khoản quản trị; tài khoản chỉ dùng được sau khi một quản trị viên khác duyệt. */
export function RegisterAdminPage() {
  const [form] = Form.useForm<FormValues>();

  const mutation = useMutation<void, ApiError, FormValues>({
    mutationFn: (values) =>
      authApi.registerAdmin({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        password: values.password,
      }),
    onError: (error) => {
      applyFormErrors(form, error, { EMAIL_ALREADY_REGISTERED: 'email' });
    },
  });

  if (mutation.isSuccess) {
    return (
      <AuthCard>
        <Result
          status="success"
          title="Đã gửi đăng ký"
          subTitle="Tài khoản đang chờ một quản trị viên duyệt. Bạn đăng nhập được sau khi được duyệt."
          extra={<Link to="/login">Quay lại đăng nhập</Link>}
          style={{ padding: 0 }}
        />
      </AuthCard>
    );
  }

  // Lỗi của từng ô đã hiện dưới ô đó; các lỗi còn lại hiện bằng Alert trong thẻ.
  const { error } = mutation;
  const alert =
    error && error.fieldErrors.length === 0 && error.code !== 'EMAIL_ALREADY_REGISTERED' ? error.message : null;

  return (
    <AuthCard>
      <Alert
        type="info"
        showIcon
        message="Tài khoản quản trị mới phải được một quản trị viên duyệt trước khi dùng."
        style={{ marginBottom: 16 }}
      />
      {alert && <Alert type="error" showIcon message={alert} style={{ marginBottom: 16 }} />}
      <Form form={form} layout="vertical" requiredMark={false} onFinish={(values) => mutation.mutate(values)}>
        <Form.Item
          name="fullName"
          label="Họ tên"
          rules={[
            { required: true, whitespace: true, message: 'Nhập họ tên' },
            { max: 100, message: 'Họ tên tối đa 100 ký tự' },
          ]}
        >
          <Input size="large" autoComplete="name" autoFocus />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Nhập email' },
            { type: 'email', message: 'Email không hợp lệ' },
          ]}
        >
          <Input size="large" autoComplete="username" />
        </Form.Item>
        <Form.Item name="password" label="Mật khẩu" rules={passwordRules}>
          <Input.Password size="large" autoComplete="new-password" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="Nhập lại mật khẩu"
          dependencies={['password']}
          rules={[
            { required: true, message: 'Nhập lại mật khẩu' },
            ({ getFieldValue }) => ({
              validator: (_, value) =>
                !value || value === getFieldValue('password')
                  ? Promise.resolve()
                  : Promise.reject(new Error('Mật khẩu nhập lại không khớp')),
            }),
          ]}
        >
          <Input.Password size="large" autoComplete="new-password" />
        </Form.Item>
        <Button type="primary" htmlType="submit" size="large" block loading={mutation.isPending}>
          Gửi đăng ký
        </Button>
      </Form>
      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <Link to="/login">Quay lại đăng nhập</Link>
      </div>
    </AuthCard>
  );
}

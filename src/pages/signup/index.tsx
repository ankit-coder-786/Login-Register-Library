import { useState } from 'react';
import './index.css';
import { Button, Container, Form, Row, type FormControlProps } from 'react-bootstrap';
import { useMutation } from '@tanstack/react-query';
import apiService from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { LOGIN_ROUTE } from '../../constants';

export default function Signup() {
    const navigate = useNavigate();
    const [validated, setValidated] = useState(false);

    const { mutate: signup } = useMutation({
        mutationKey: ['signupMutation'],
        mutationFn: (data) => apiService.post('/auth/signup', data).then(response => response),
        onSuccess: () => navigate(LOGIN_ROUTE, { replace: true })
    })

    // @ts-expect-error
    const handleSubmit = (e) => {
        e.preventDefault();
        setValidated(true);
        const form = e.target;
        if (form.checkValidity()) {
            const data: any = {}
            form.querySelectorAll('input.form-control').forEach((input: FormControlProps) => {
                if (input.name && input.name !== 're-password') data[input.name] = input.value;
            });
            signup(data);
        }
    }

    const onLogin = () => {
        navigate(LOGIN_ROUTE, { replace: true })
    }

    return (
        <Container className="d-flex align-items-center justify-content-center vh-100">
            <Row>
                <h3 className='mb-3'>Sign up</h3>
                <Form onSubmit={(e) => handleSubmit(e)} validated={validated} noValidate={true}>
                    <Form.Group id="email" className='mb-3'>
                        <Form.Control name='email' type="email" required placeholder='Enter email' />
                        <Form.Control.Feedback type='invalid'>Please enter email</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group id="password" className='mb-3'>
                        <Form.Control name='password' type="password" required
                            placeholder='Enter password' minLength={8} />
                        <Form.Control.Feedback type='invalid'>Please enter password (min 8 characters)</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group id="re-password">
                        <Form.Control name='re-password' type="password" required
                            placeholder='Re enter password' minLength={8} />
                        <Form.Control.Feedback type='invalid'>Please enter password (min 8 characters)</Form.Control.Feedback>
                    </Form.Group>
                    <p className='mt-3'>Already have account ? Let's <a href="#" onClick={onLogin}>Login</a></p>
                    <div className='d-flex justify-content-end'>
                        <Button className="mt-3" type="submit" size='lg'>Signup</Button>
                    </div>
                </Form>
            </Row>
        </Container>
    )
}
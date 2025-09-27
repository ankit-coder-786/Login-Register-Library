import { useState } from 'react';
import './index.css';
import { Button, Container, Form, Row, type FormControlProps } from 'react-bootstrap';
import { useMutation } from '@tanstack/react-query';
import apiService from '../../services/api';
import { dispatchAuthEvent } from '../../services/event-emitter/EventEmitter';
import { SIGN_IN_FAILED, SIGN_IN_SUCCESS } from '../../constants';
import { useNavigate } from 'react-router-dom';

export default function Login() {

    const [validated, setValidated] = useState(false);
    const navigate = useNavigate();

    const { mutate: login } = useMutation({
        mutationKey: ['loginMutation'],
        mutationFn: (data) => apiService.post('/auth/login', data).then(response => response),
        onSuccess: response => { dispatchAuthEvent(SIGN_IN_SUCCESS, response.data) },
        onError: error => { dispatchAuthEvent(SIGN_IN_FAILED, error) }
    })

    // @ts-expect-error
    const handleSubmit = (e) => {
        e.preventDefault();
        setValidated(true);
        const form = e.target;
        if (form.checkValidity()) {
            const data: any = {}
            form.querySelectorAll('input.form-control').forEach((input: FormControlProps) => {
                if (input.name) data[input.name] = input.value;
            });
            login(data);
        }
    }

    const onRegister = (e:any) => {
        e.preventDefault();
        navigate('/signup');
    }
    return (
        <Container className="d-flex align-items-center justify-content-center vh-100">
            <Row>
                <h3 className='mb-3'>Log In</h3>
                <Form onSubmit={(e) => handleSubmit(e)} validated={validated} noValidate={true}>
                    <Form.Group id="email" className='mb-3'>
                        <Form.Control name='email' type="email" required placeholder='Enter email' />
                        <Form.Control.Feedback type='invalid'>Please enter email</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group id="password">
                        <Form.Control name='password' type="password" required
                            placeholder='Enter password' minLength={8} />
                        <Form.Control.Feedback type='invalid'>Please enter password (min 8 characters)</Form.Control.Feedback>
                    </Form.Group>
                    <p className='mt-3'>New here ? Let's <a href="#" onClick={onRegister}>Register</a></p>
                    <div className='d-flex justify-content-end'>
                        <Button className="mt-3" type="submit" size='lg'>Log In</Button>
                    </div>
                </Form>
            </Row>
        </Container>
    )
}
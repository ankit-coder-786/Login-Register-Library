import { useState } from 'react';
import './index.css';
import { Button, Container, Form, Row, type FormControlProps } from 'react-bootstrap';
import { useMutation } from '@tanstack/react-query';
import { apiService } from '../../services/api';

export default function Signup() {

    const [validated, setValidated] = useState(false);

    const { data, mutate: signup } = useMutation({
        mutationKey: ['signupMutation'],
        mutationFn: (data) => apiService.post('/auth/signup', data).then(response => response)
    })

    // @ts-expect-error
    const handleSubmit = (e) => {
        e.preventDefault();
        setValidated(true);
        const form = e.target;
        if (form.checkValidity()) {
            const data: any = {}
            form.querySelectorAll('input.form-control').forEach((input: FormControlProps) => {
                if (input.name !== 're-password') data[input.name] = input.value;
            });
            signup(data);
        }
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
                    <Form.Group id="password">
                        <Form.Control name='password' type="password" required placeholder='Enter password' />
                        <Form.Control.Feedback type='invalid'>Please enter password</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group id="password">
                        <Form.Control name='re-password' type="password" required placeholder='Re enter password' />
                        <Form.Control.Feedback type='invalid'>Please re-enter password</Form.Control.Feedback>
                    </Form.Group>
                    <div className='d-flex justify-content-end'>
                        <Button className="mt-3" type="submit" size='lg'>Signup</Button>
                    </div>
                </Form>
            </Row>
        </Container>
    )
}
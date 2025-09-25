import { useState } from 'react';
import './index.css';
import { Button, Container, Form, Row } from 'react-bootstrap';

export default function Login() {
    const [validated, setValidated] = useState(false);

    // @ts-expect-error
    const handleSubmit = (e) => {
        e.preventDefault();
        setValidated(true);
        const form = e.currentTarget;
        if(form.checkValidity()){

        }
    }

    return (
        <Container className="d-flex align-items-center justify-content-center vh-100">
            <Row>
                <h3 className="mb-4">Log In</h3>
                <Form onSubmit={handleSubmit} validated={validated} noValidate={true}>
                    <Form.Group id="email" className='mb-3'>
                        <Form.Control type="email" required placeholder='Enter email' />
                        <Form.Control.Feedback type='invalid'>Please enter email</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group id="password">
                        <Form.Control type="password" required placeholder='Enter password' />
                        <Form.Control.Feedback type='invalid'>Please enter password</Form.Control.Feedback>
                    </Form.Group>
                    <Button className="w-100 mt-3" type="submit">
                        Log In
                    </Button>
                </Form>
            </Row>
        </Container>
    )
}
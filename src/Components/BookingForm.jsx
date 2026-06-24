import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

const BookingForm = ({ show, handleClose, hotel }) => {
    if (!hotel) return null;

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Book Hotel</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <h5 className="mb-3">{hotel.name}</h5>

                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" placeholder="Enter your name" />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Check-In Date</Form.Label>
                        <Form.Control type="date" />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Check-Out Date</Form.Label>
                        <Form.Control type="date" />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Price</Form.Label>
                        <Form.Control type="text" value={hotel.price} disabled />
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Cancel
                </Button>
                <Button variant="primary">
                    Confirm Booking
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default BookingForm;

import React, { useState } from "react";
import hotel from "../Api/Hotel-data.json";
import { Button, Col, Container, Row } from "react-bootstrap";
import BookingForm from "./BookingForm";
import "../assets/css/Hotel.css";

export const Hotel = () => {

    const [show, setShow] = useState(false);
    const [selectedHotel, setSelectedHotel] = useState(null);

    const handleShow = (hotel) => {
        setSelectedHotel(hotel);
        setShow(true);
    };

    const handleClose = () => setShow(false);


    return (
        <>
            <Container>
                <Row className="card-main g-4 my-5">
                    {hotel.map((curelm) => {

                        return (
                            <Col xs={12} sm={6} md={4} lg={3} key={curelm.id}>
                                <div className="card h-100">
                                    <div className="card-img">
                                        <img className="img-fluid rounded-top" src={curelm.img_url} alt={curelm.name} width="100%" />
                                    </div>
                                    <div className="card-content p-3">
                                        <h4 className="card-title">{curelm.name}</h4>
                                        <h6 className="card-title">{curelm.price}</h6>
                                        <p className="card-rating">Rating : {curelm.rating}</p>
                                        <a href={curelm.location} target="_black">
                                            <Button className="card-loaction">Loaction</Button>
                                            <Button className="card-loaction" onClick={() => handleShow(curelm)}>Book Now</Button>

                                        </a>
                                    </div>
                                </div>
                            </Col>
                        );
                    })}
                    <BookingForm
                        show={show}
                        handleClose={handleClose}
                        hotel={selectedHotel}
                    />

                </Row>
            </Container>
        </>
    )

}
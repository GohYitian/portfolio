import React, { useState } from "react";
import { introduction, contactInfo } from "../Data/data";
import "./style.css";
import { Col, Container, Row, Button } from "react-bootstrap";
import Skillsets from "../common/Skillsets";
import SocialList from "../common/SocialList";
import ResumePDF from "../../assets/GohYitian_resume.pdf";

function Home() {
  const [showPreview, setShowPreview] = useState(false);
  const handlePreview = () => {
    setShowPreview(!showPreview);
  };

  const handleContactMe = () => {
    window.open(contactInfo.whatsapp, "_blank");
  };

  return (
    <Container>
      <Row className="about">
        <Col xs={12} className="details">
          <Row>
            <Col md={12}>
              <h4>Hello, I'm Yitian Goh.</h4>
            </Col>
            <Col md={12}>
              <h2 className="person-position">{introduction.title}</h2>
            </Col>
            <Col md={12}>
              <article>{introduction.description}</article>
            </Col>
            <Col md={12}>
              <SocialList />
            </Col>
            <Col md={12}>
              <Button
                variant="outline-dark"
                className="button"
                onClick={handlePreview}
              >
                {showPreview ? 'Hide Resume':'View Resume'}
              </Button>{" "}
              <Button
                variant="dark"
                className="button"
                onClick={handleContactMe}
              >
                Contact Me
              </Button>
            </Col>
          </Row>
        </Col>
        <Col xs={12} md={1}></Col>
      </Row>

      {/* Embed the resume for viewing */}
      {showPreview && <Row>
        <Col xs={12}>
          <iframe
            src={ResumePDF+ "#zoom=FitH"}
            width="100%"
            height="600px"
            title="Resume"
            style={{ border: "1px solid #ccc", borderRadius: "8px" }}
          ></iframe>
        </Col>
      </Row>
      }

      <Skillsets />
    </Container>
  );
}

export default Home;

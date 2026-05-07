import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import { Col } from "react-bootstrap"

const Cards = ({ country }) => {

    return (

        <Col xs={6} md={4} lg={3}>

            <Card className="mt-3">

                <Card.Img
                    variant="top"
                    src={country.flags.png}
                />

                <Card.Body>

                    <Card.Title>
                        {country.name.common}
                    </Card.Title>

                    <Card.Text>
                        Continents: {country.continents}
                    </Card.Text>

                    <Card.Text>
                        Capital: {country.capital}
                    </Card.Text>

                    <Button variant="primary">
                        Add to favourites
                    </Button>

                </Card.Body>

            </Card>

        </Col>

    )
}

export default Cards
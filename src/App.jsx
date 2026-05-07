import { useEffect, useState } from "react"
import { Container, Row } from "react-bootstrap"
import Cards from "./components/Cards/Cards.jsx"
import Alert from 'react-bootstrap/Alert'
import Spinner from 'react-bootstrap/Spinner'

const App = () => {

    const [data, setData] = useState([])
    const [input, setInput] = useState("")
    const [loading, setLoading] = useState(false)

    useEffect(() => {

        const getData = async () => {

            setLoading(true)

            try {

                const response = await fetch(
                    `https://restcountries.com/v3.1/name/${input}`
                )

                if (!response.ok) {
                    setData([])
                    setLoading(false)
                    return
                }

                const data = await response.json()
                setData(data)

            } catch (error) {

                console.log("Errore API:", error)
                setData([])

            } finally {
                setLoading(false)
            }
        }

        getData()

    }, [input])

    return (

        <Container>

            <input
                type="text"
                placeholder="Cerca un paese"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="mt-3 center"
            />
            {loading && (
                <div className="mt-3 text-center">
                    <Spinner animation="border" />
                </div>
            )}

            {!loading && input !== "" && data.length === 0 && (
                <Alert variant="warning" className="mt-3">
                    Nessun paese trovato
                </Alert>
            )}

            <Row>

                {data.map((country) => (

                    <Cards
                        key={country.cca3}
                        country={country}
                    />

                ))}

            </Row>

        </Container>

    )
}

export default App
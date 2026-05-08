import styled from 'styled-components'

const Container = styled.div`
max-width: 400px;
margin: auto;
background-color: blue;
padding: 12px;
`

const Text = styled.h1`
    color: white;
    font-size: 30px;

`

const Button = styled.button`
    color: black;
    padding: 10px;
    background-color: olivedrab;
`

const Card = () => {
    return(
        <Container>
            <Text>Hi</Text>
            <Text>Albert</Text>
            <Button>button</Button>
        </Container>
    )
}

export default Card

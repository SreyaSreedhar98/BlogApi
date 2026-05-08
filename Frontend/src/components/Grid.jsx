import React from 'react'
import styled from 'styled-components'
import Card from './Card'

const GridContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(4,1fr);
    gap: 1px;
`

const Grid = () => {
  return (
    <GridContainer>
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
    </GridContainer>
  )
}

export default Grid
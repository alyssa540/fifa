import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Player = ({el}) => {
    return (
        <div>
          <div className='playerCard'>
            <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src= {el.image}/>
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Text>
          {el.team}{el.jerseyNumber}{el.age}
        </Card.Text>
        <Button className='player-btn' variant="primary">pick player</Button>
      </Card.Body>
    </Card></div>
        </div>
    );
}

export default Player;

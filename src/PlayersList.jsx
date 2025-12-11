import Player from './Player.jsx';
import players from './players';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const PlayersList = () => {
  const containerStyle = {
    paddingTop: '60px',
    paddingBottom: '60px',
    minHeight: '100vh'
  };

  const titleStyle = {
    textAlign: 'center',
    color: '#ffffff',
    marginBottom: '60px',
    fontSize: '3.5rem',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '3px',
    textShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
    background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  };

  return (
    <Container fluid style={containerStyle}>
      <h1 style={titleStyle}>FIFA Player Cards</h1>
      <Row>
        {players.map((player, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;

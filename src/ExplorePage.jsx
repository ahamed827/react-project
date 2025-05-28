import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ExplorePage = () => {
  const { cardId } = useParams();

  // In a real application, you would fetch card details based on cardId
  // For this example, we'll just display the ID.
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Exploring Card ID: {cardId}</h2>
      <p>This is where detailed information about card "{cardId}" would be displayed.</p>
      <p>You could fetch data from an API using this ID to show specific content.</p>
      <br />
      <Link to="/Comp1" style={{ textDecoration: 'none', color: '#007bff', border: '1px solid #007bff', padding: '10px 15px', borderRadius: '5px' }}>
        Back to Home
      </Link>
    </div>
  );
};

export default ExplorePage;
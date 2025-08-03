import React from 'react';

const FeatureCard = ({ feature }) => {
  return (
    <div>
      <h3>Feature Details</h3>
      <pre>{JSON.stringify(feature.properties, null, 2)}</pre>
    </div>
  );
};

export default FeatureCard;

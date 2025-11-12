import React from 'react';
import useFetch from '../hooks/useFetch';
import SpellCard from '../components/SpellCard';
import Loading from '../components/Loading';

const Spells = () => {
  const { data, isLoading, error } = useFetch('https://hp-api.onrender.com/api/spells');

  if (isLoading) return <Loading />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-6">
      {data && data.map((spell) => (
        <SpellCard spell={spell} key={spell.id} />
      ))}
    </div>
  );
};

export default Spells;
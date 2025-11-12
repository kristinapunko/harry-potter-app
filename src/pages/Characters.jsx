import React from 'react';
import useFetch from '../hooks/useFetch';
import CharacterCard from '../components/CharacterCard';
import Loading from '../components/Loading';

const Characters = () => {
  const { data, isLoading, error } = useFetch('https://hp-api.onrender.com/api/characters');
  
  if (isLoading) return <Loading />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2 ">
        {data && data.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}

      </div>
    </div>
  );
};

export default Characters;
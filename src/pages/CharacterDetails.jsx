import React from "react";
import { useLocation } from "react-router-dom";
import { FaCalendar, FaHatWizard, FaHouse } from "react-icons/fa6";
import { GiAlienSkull } from "react-icons/gi";

const CharacterDetails = () => {
  const location = useLocation();
  const { character } = location.state || {};

  if (!character)
    return (
      <p className="text-center text-[#ac9c8b] mt-10">
        No character data found.
      </p>
    );

  return (
    <div className="w-full bg-[#fff9f3] rounded-2xl shadow-md py-3 px-6 sm:p-4 xl:p-8  max-w-7xl mx-auto lg:mt-4">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#ac9c8b] border-b-2 border-[#f6dbc6] pb-3 mb-4 lg:mb-10 text-center">
        {character.name}
      </h1>

      <div className="flex flex-col sm:flex-row gap-4 lg:gap-8 items-center justify-center">
        <div>
          {character.image ? (
            <img
              src={character.image}
              alt={character.name}
              className="w-full lg:w-auto h-[350px] lg:h-[400px] rounded-2xl shadow-xl border border-[#e3d5ca] object-cover bg-[#fffaf5]"
            />
          ) : (
            <div
              className="w-75 sm:w-48 md:w-56 lg:w-80 h-[350px] lg:h-[450px] flex items-center justify-center rounded-2xl shadow-xl border border-[#e3d5ca] bg-[#fffaf5] text-[#ac9c8b] text-lg text-center"
            >
              Photo is lost
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1 md:gap-4 lg:gap-6 text-[#3c2a3e] w-full sm:w-5/6 md:w-3/6 lg:w-1/2 text-base sm:text-lg  px-2 sm:px-4">
          <p className="flex items-center gap-2">
            <FaHouse className="text-[#ac9c8b]" />
            <span className="font-semibold text-[#ac9c8b]">House:</span>{" "}
            {character.house || "Unknown"}
          </p>

          <p className="flex items-center gap-2">
            <FaCalendar className="text-[#ac9c8b]" />
            <span className="font-semibold text-[#ac9c8b]">Born in:</span>{" "}
            {character.dateOfBirth || "Unknown"}
          </p>

          <p className="flex items-center gap-2">
            <FaHatWizard className="text-[#ac9c8b]" />
            <span className="font-semibold text-[#ac9c8b]">Actor:</span>{" "}
            {character.actor || "Unknown"}
          </p>

          <p className="flex items-center gap-2">
            <GiAlienSkull className="text-[#ac9c8b]" />
            <span className="font-semibold text-[#ac9c8b]">Species:</span>{" "}
            {(character.species &&
              character.species[0].toUpperCase() + character.species.slice(1)) ||
              "Unknown"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetails;

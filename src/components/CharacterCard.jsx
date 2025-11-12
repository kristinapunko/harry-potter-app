import { IoMdPerson } from "react-icons/io";
import { FaCalendar, FaHatWizard, FaHouse } from "react-icons/fa6";
import { Link } from "react-router-dom";

const CharacterCard = ({ character }) => {
  return (
    <Link
      to={`/characters/${character.id}`}
      state={{ character }}
      className="block shadow-lg bg-[#ac9c8b] rounded-2xl overflow-hidden transform hover:scale-105 transition duration-300 m-2"
    >
      <div className="w-full h-80 flex items-center justify-center">
        {character.image ? (
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-full object-cover object-top rounded-2xl  border border-[#e3d5ca] bg-[#fffaf5]"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center rounded-2xl  border border-[#e3d5ca] bg-[#fffaf5] text-[#ac9c8b] text-lg text-center"
          >
            Photo is lost
          </div>
        )}

      </div>
      <div className="p-5 bg-[#fff9f3]">
        <h2 className="text-xl font-bold flex items-center gap-2 text-[#543c52] min-w-0">
          <IoMdPerson className="flex-shrink-0" />
          <span
            className="truncate"
            title={character.name}
          >
            {character.name}
          </span>
        </h2>

        <p className="text-gray-600 flex items-center gap-2 mt-2">
          <FaHouse /> {character.house || "Unknown"}
        </p>
        <p className="text-gray-600 flex items-center gap-2 mt-2">
          <FaCalendar /><span className="font-semibold">Birth:</span> {character.dateOfBirth || "Unknown"}
        </p>
        <p className="text-gray-600 flex items-center gap-2 mt-2">
          <FaHatWizard />  <span className="font-semibold">Wizard:</span> {character.wizard ? "Yes" : "No"}
        </p>
      </div>
    </Link>
  );
};

export default CharacterCard;

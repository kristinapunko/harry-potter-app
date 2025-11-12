const SpellCard = ({ spell }) => {
    return (
        <div className="bg-[#f5d9c6]/60 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02] text-center py-6 px-4 my-6 mx-6">
            <h2 className="text-xl font-semibold text-[#8c7a6b] mb-2">{spell.name}</h2>
            <p className="text-[#6c5f57] text-sm">{spell.description}</p>
        </div>
    );
};

export default SpellCard;

function Card({ icon, title, value }) {
  return (
    <div
      className="bg-white text-black p-4 rounded-lg
     shadow-md flex items-center space-x-6 dark:bg-gray-800 dark:text-white"
    >
      <div className="text-3xl text-gray-500">{icon}</div>
      <div className="text-lg font-semibold">
        <h2>{title}</h2>
        <p className="text-xl">{value}</p>
      </div>
    </div>
  );
}

export default Card;

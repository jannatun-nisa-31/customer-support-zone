import React, { use } from "react";

const Card = ({ fetchPromise }) => {
  const promiseData = use(fetchPromise);
  console.log(promiseData);

  return (
    <div className="grid grid-cols-2 gap-2.5 mt-4 ">
      {promiseData.map((data) => (
        <div key={data.id}>
          <div className="h-[150px]  bg-gray-100 rounded-lg drop-shadow-lg">
            <div className="flex justify-between p-2">
              <h1 className="font-semibold text-lg">{data.title}</h1>
              <button className="rounded-2xl py-1 px-4 bg-green-300">
                {data.status}
              </button>
            </div>
            <p className="p-2">{data.description}</p>
            <div className="flex justify-between p-2">
              <div className="flex items-center">
                <p className="text-xs font-bold">{data.id}</p>
                <p className="ml-4 text-m">{data.priority}</p>
              </div>
              <div className="flex items-center">
                <p className="text-xs">{data.customer}</p>
                <p className="ml-4 text-xs">
                  <span>🕧</span> {data.createdAt}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    
    </div>
  );
};

export default Card;

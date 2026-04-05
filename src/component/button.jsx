

export default function Kgbutton({click}) {
  let but = ['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.'];

  return (
    <div className="flex flex-wrap justify-center">
      {but.map((item) => (
        <button
            key={item}
            className="bg-gray-300 border border-gray-600 text-2xl font-semibold p-3 m-2 w-16 rounded hover:bg-gray-600 hover:border-gray-300 hover:text-white"

            onClick={()=>click(item)}
         
        >
          {item}
        </button>
      ))}
    </div>
  );
}

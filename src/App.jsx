import { useEffect, useState } from "react";

function App() {
  const [limit, setLimit] = useState(5);
  const [data, setData] = useState([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("az");

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(
        "https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a"
      );
      const data = await res.json();
      setData(data.drinks);
    }
    fetchData();
  }, []);

  const filtered = data
    .filter((x) => {
      return x.strDrink.toLowerCase().includes(query);
    })
    .sort((a, b) => {
      if (sort === "az") {
        return a.strDrink.localeCompare(b.strDrink);
      } else {
        return b.strDrink.localeCompare(a.strDrink);
      }
    });

  return (
    <main className="bg-[#f3f4f6] min-h-screen w-screen p-21">
      <div className="rounded-[8px] bg-white m-auto max-w-6xl p-10">
        <h1
          className="text-center font-semibold"
          style={{
            fontSize: "1rem",
          }}
        >
          Catalogue Cocktails
        </h1>
        <header className="bg-[#f3f4f6] flex items-center p-5 rounded-[8px] gap-10">
          <div className="flex flex-col gap-2 w-full">
            <label>Rechercher par nom :</label>
            <input
              type="text"
              className="bg-white rounded-[8px] px-4 py-2"
              placeholder="Ex: Apple Martini"
              onChange={(e) => {
                setQuery(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col gap-2 w-full">
            <label>Limite d'affichage : {limit} cocktails</label>
            <input
              type="range"
              onChange={(e) => {
                setLimit(e.target.valueAsNumber);
              }}
              step={1}
              max={10}
            />
          </div>
          <div className="flex flex-col gap-2 w-full">
            <label>Trier par :</label>
            <select
              className="bg-white rounded-[8px] px-4 py-2"
              onChange={(e) => {
                setSort(e.target.value);
              }}
            >
              <option value={"az"}>Nom (A-Z)</option>
              <option value={"za"}>Nom (Z-A)</option>
            </select>
          </div>
        </header>
        <div className="grid grid-cols-3 gap-10 mt-20">
          {filtered.slice(0, limit).map((drink) => {
            return (
              <div className="rounded-[8px] overflow-hidden shadow-md">
                <img src={drink.strDrinkThumb} alt="" />
                <div className="p-5">
                  <h2 className="text-[1.2rem] font-semibold">
                    {drink.strDrink}
                  </h2>
                  <div className="text-[0.9rem] text-gray-500">
                    <p>Verre : {drink.strGlass}</p>
                    <p>
                      Ingrédients clés :{" "}
                      {Array.from({ length: 15 })
                        .map((_, i) => {
                          return drink[`strIngredient${i + 1}`];
                        })
                        .filter((x) => x != null)
                        .join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default App;

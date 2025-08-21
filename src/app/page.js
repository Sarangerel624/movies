"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
function Page() {
  const [addMovie, setAddMovie] = useState([]);
  const [inputValues, setinputValues] = useState({
    movieName: "",
    url: "",
    tier: "S",
  });
  const handleInputValue = (e) => {
    const { name, value } = e.target;
    if (name === "movieName") {
      setinputValues({ ...inputValues, movieName: value });
    }
    if (name === "url") {
      setinputValues({ ...inputValues, url: value });
    }
    if (name === "tier") {
      setinputValues({ ...inputValues, tier: value });
    }
  };
  const addMovies = () => {
    if (inputValues.movieName === "" || inputValues.url === "") return;
    setAddMovie([...addMovie, inputValues]);
  };
  console.log(inputValues.tier);

  return (
    <div>
      <div className="text-center font-bold text-3xl">Movie Tier List</div>
      <div className="flex justify-center mt-[30px] gap-5">
        <Input
          placeholder="movie name..."
          className="w-[300px] h-[30px]"
          value={inputValues.movieName}
          name="movieName"
          onChange={(e) => handleInputValue(e)}
        />
        <Input
          placeholder="img URL..."
          className="w-[300px] h-[30px]"
          value={inputValues.url}
          name="url"
          onChange={(e) => handleInputValue(e)}
        />
        <select
          name="tier"
          value={inputValues.tier}
          onChange={(e) => handleInputValue(e)}
        >
          <option value="S">S</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>
        <Button variant="outline" onClick={addMovies}>
          Add
        </Button>
      </div>
      <div>
        {["S", "A", "B", "C"].map((tier, id) => {
          const filteredMovies = addMovie.filter(
            (movie) => movie.tier === tier
          );
          console.log(tier);
          return (
            <div key={id}>
              <div className="flex justify-center">
                <div className="font-bold text-xl mt-5">{tier} Tier</div>
              </div>
              <div className="flex flex-wrap w-[1000px] gap-7 ml-6 mt-6">
                {filteredMovies.map((movie, index) => {
                  return (
                    <Card
                      key={index}
                      className="w-[270px] h-[360px] hover:shadow-gray-400"
                    >
                      <div>
                        <img
                          src={movie.url}
                          className="w-[250px] h-[240px] pl-4"
                        ></img>
                        <div className="pl-4 font-bold text-center">
                          {movie.movieName}
                        </div>
                        <div className="font-bold text-center">
                          {movie.tier}
                        </div>
                        <div className="flex justify-center">
                          <Button variant="destructive" className="ml-4">
                            Delete
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Page;

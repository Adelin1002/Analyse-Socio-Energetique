import { useAppContext } from "../context/AppContext";
import {
  BarChart3,
  Database,
  Globe2,
  Leaf,
  Zap
} from "lucide-react";


const Indicators = () => {

  const { indicators, countries } = useAppContext();


  const getCountryName = (code) => {

    const country = countries.find(
      c => c.code === code
    );

    return country ? country.name : code;

  };


  return (

    <div className="space-y-8">



      {/* Header */}

      <section
        className="
           bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
          rounded-3xl
          p-8
          text-white
          shadow-xl
        "
      >

        <div className="flex items-center gap-4">

          <div
            className="
              bg-white/20
              p-3
              rounded-xl
            "
          >
            <BarChart3 size={35}/>
          </div>


          <div>

            <h1 className="text-4xl font-bold">
              Indicateurs Socio-Énergétiques
            </h1>

            <p className="text-emerald-100 mt-2">
              Analyse des données énergétiques, économiques
              et sociales des différents pays.
            </p>

          </div>

        </div>


        <div className="mt-6 flex gap-3 flex-wrap">


          <span
            className="
              bg-white/20
              px-4
              py-2
              rounded-full
              text-sm
            "
          >
            {indicators.length} indicateurs
          </span>


          <span
            className="
              bg-white/20
              px-4
              py-2
              rounded-full
              text-sm
            "
          >
            {countries.length} pays
          </span>


        </div>


      </section>






      {/* Empty state */}

      {
        indicators.length === 0 ?

        (

          <div
            className="
              bg-white
              rounded-2xl
              shadow
              p-10
              text-center
            "
          >

            <Database
              size={45}
              className="mx-auto text-gray-400"
            />

            <p className="mt-4 text-gray-500">
              Aucun indicateur disponible.
            </p>


          </div>

        )


        :


        (


        <div
          className="
            bg-white
            rounded-3xl
            shadow-lg
            overflow-hidden
          "
        >


          <div className="overflow-x-auto">


            <table
              className="
                min-w-full
                text-sm
              "
            >


              <thead>


                <tr
                  className="
                    bg-gray-100
                    text-gray-700
                    uppercase
                    text-xs
                  "
                >

                  <th className="px-6 py-4 text-left">
                    Pays
                  </th>

                  <th className="px-6 py-4">
                    Année
                  </th>

                  <th className="px-6 py-4">
                    Électricité %
                  </th>

                  <th className="px-6 py-4">
                    CO₂ t/pers
                  </th>

                  <th className="px-6 py-4">
                    PIB/hab $
                  </th>

                  <th className="px-6 py-4">
                    Intensité
                  </th>

                  <th className="px-6 py-4">
                    Renouvelable %
                  </th>

                  <th className="px-6 py-4">
                    Population
                  </th>


                </tr>


              </thead>



              <tbody>


              {
                indicators.map(ind=>(


                  <tr

                    key={ind.id}

                    className="
                      border-t
                      hover:bg-gray-50
                      transition
                    "

                  >



                    {/* Country */}

                    <td
                      className="
                        px-6
                        py-4
                        font-semibold
                        text-gray-800
                      "
                    >

                      <div
                        className="
                          flex
                          items-center
                          gap-2
                        "
                      >

                        <Globe2
                          size={18}
                          className="text-blue-500"
                        />

                        {getCountryName(ind.country)}

                      </div>

                    </td>





                    <td className="px-6 py-4 text-center">

                      <span
                        className="
                          bg-gray-100
                          px-3
                          py-1
                          rounded-full
                        "
                      >
                        {ind.year}
                      </span>

                    </td>





                    <td className="px-6 py-4 text-center">

                      <span
                        className="
                          bg-blue-100
                          text-blue-700
                          px-3
                          py-1
                          rounded-full
                        "
                      >
                        {ind.electricity_access}%
                      </span>

                    </td>






                    <td className="px-6 py-4 text-center">

                      {ind.co2_emissions}

                    </td>






                    <td className="px-6 py-4 text-center">

                      {ind.gdp_per_capita}

                    </td>






                    <td className="px-6 py-4 text-center">

                      <span
                        className="
                          flex
                          justify-center
                          items-center
                          gap-1
                        "
                      >

                        <Zap
                          size={16}
                          className="text-yellow-500"
                        />

                        {ind.energy_intensity}

                      </span>

                    </td>







                    <td className="px-6 py-4 text-center">

                      <span
                        className="
                          flex
                          justify-center
                          items-center
                          gap-1
                          text-green-600
                        "
                      >

                        <Leaf size={16}/>

                        {ind.renewable_share}%

                      </span>

                    </td>







                    <td
                      className="
                        px-6
                        py-4
                        text-center
                      "
                    >

                      {Number(ind.population).toLocaleString()}

                    </td>



                  </tr>


                ))
              }


              </tbody>



            </table>


          </div>


        </div>


        )

      }



    </div>

  );

};


export default Indicators;
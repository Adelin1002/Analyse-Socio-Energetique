import {
  Globe2,
  CalendarDays,
  Zap,
  Wind,
  Factory,
  DollarSign,
  Users
} from "lucide-react";


const IndicatorTable = ({ indicators, countries }) => {


  const getCountryName = (code) => {

    const country = countries.find(
      c => c.code === code
    );

    return country ? country.name : code;

  };



  const formatNumber = (value) => {

    if (!value) return "-";

    return Number(value).toLocaleString();

  };



  if(indicators.length === 0){

    return (

      <div
        className="
          bg-white
          rounded-2xl
          shadow
          p-10
          text-center
          text-gray-500
        "
      >

        Aucun indicateur disponible.

      </div>

    );

  }




  return (

    <div
      className="
        bg-white
        rounded-3xl
        shadow-lg
        overflow-hidden
      "
    >


      <div
        className="
          overflow-x-auto
          max-h-[600px]
        "
      >


        <table
          className="
            min-w-full
            text-sm
          "
        >



          <thead
            className="
              bg-gray-100
              sticky
              top-0
              z-10
            "
          >

            <tr
              className="
                text-gray-600
                uppercase
                text-xs
              "
            >


              <th className="px-6 py-4 text-left">

                <div className="flex gap-2 items-center">

                  <Globe2 size={16}/>

                  Pays

                </div>

              </th>




              <th className="px-6 py-4">

                <div className="flex justify-center gap-2 items-center">

                  <CalendarDays size={16}/>

                  Année

                </div>

              </th>





              <th className="px-6 py-4">

                <div className="flex justify-center gap-2">

                  <Zap size={16}/>

                  Électricité %

                </div>

              </th>





              <th className="px-6 py-4">

                <div className="flex justify-center gap-2">

                  <Factory size={16}/>

                  CO₂

                </div>

              </th>





              <th className="px-6 py-4">

                <div className="flex justify-center gap-2">

                  <DollarSign size={16}/>

                  PIB/hab

                </div>

              </th>





              <th className="px-6 py-4">

                Intensité

              </th>





              <th className="px-6 py-4">

                <div className="flex justify-center gap-2">

                  <Wind size={16}/>

                  Renouvelable %

                </div>

              </th>





              <th className="px-6 py-4">

                <div className="flex justify-center gap-2">

                  <Users size={16}/>

                  Population

                </div>

              </th>


            </tr>


          </thead>






          <tbody>


          {
            indicators.map(ind => (


              <tr

                key={ind.id}

                className="
                  border-t
                  hover:bg-gray-50
                  transition
                "

              >



                {/* Pays */}

                <td
                  className="
                    px-6
                    py-4
                    font-semibold
                    text-gray-800
                  "
                >

                  {getCountryName(ind.country)}

                </td>





                {/* Year */}

                <td
                  className="
                    px-6
                    py-4
                    text-center
                  "
                >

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







                {/* Electricity */}

                <td className="px-6 py-4 text-center">

                  <span
                    className="
                      bg-blue-100
                      text-blue-700
                      px-3
                      py-1
                      rounded-full
                      font-semibold
                    "
                  >

                    {ind.electricity_access}%

                  </span>

                </td>







                {/* CO2 */}

                <td className="px-6 py-4 text-center">

                  {ind.co2_emissions}

                </td>







                {/* GDP */}

                <td className="px-6 py-4 text-center">

                  {formatNumber(
                    ind.gdp_per_capita
                  )}

                </td>








                {/* Energy */}

                <td className="px-6 py-4 text-center">

                  {ind.energy_intensity}

                </td>








                {/* Renewable */}

                <td className="px-6 py-4 text-center">

                  <span
                    className="
                      bg-green-100
                      text-green-700
                      px-3
                      py-1
                      rounded-full
                      font-semibold
                    "
                  >

                    {ind.renewable_share}%

                  </span>

                </td>








                {/* Population */}

                <td className="px-6 py-4 text-center">

                  {formatNumber(
                    ind.population
                  )}

                </td>



              </tr>


            ))
          }


          </tbody>



        </table>


      </div>


    </div>

  );

};


export default IndicatorTable;
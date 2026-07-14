import { useAppContext } from "../context/AppContext";
import ClusterChart from "../components/ClusterChart";
import {
  Network,
  Globe2,
  Layers,
  Target,
  MapPinned
} from "lucide-react";


const CountryClusters = () => {

  const {
    countryClusters,
    countries,
    clusterResults
  } = useAppContext();



  const getCountryName = (code) => {

    const country = countries.find(
      c => c.code === code
    );

    return country ? country.name : code;

  };



  const getAlgorithm = (resultId) => {

    const result = clusterResults.find(
      cr => cr.id === resultId
    );

    return result ? result.algorithm : "Inconnu";

  };



  const getClusterStyle = (cluster) => {

    const colors = [
      "bg-blue-100 text-blue-700",
      "bg-green-100 text-green-700",
      "bg-purple-100 text-purple-700",
      "bg-orange-100 text-orange-700",
      "bg-pink-100 text-pink-700"
    ];

    return colors[cluster % colors.length];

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

            <Network size={38}/>

          </div>



          <div>

            <h1 className="text-4xl font-bold">
              Affectation des pays aux clusters
            </h1>


            <p className="text-purple-100 mt-2">
              Visualisation des groupes de pays selon
              leurs profils socio-énergétiques.
            </p>


          </div>


        </div>





        <div className="flex gap-4 mt-6 flex-wrap">


          <span
            className="
              bg-white/20
              px-4
              py-2
              rounded-full
              text-sm
            "
          >

            {countryClusters.length} pays classifiés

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

            {new Set(
              countryClusters.map(c=>c.cluster_label)
            ).size} clusters

          </span>



        </div>


      </section>







      {
        countryClusters.length === 0 ?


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

            <Layers
              size={45}
              className="mx-auto text-gray-400"
            />


            <p className="mt-4 text-gray-500">
              Aucune affectation enregistrée.
            </p>


          </div>


        )



        :



        (

        <>

          {/* Table */}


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
                      uppercase
                      text-xs
                      text-gray-600
                    "
                  >

                    <th className="px-6 py-4 text-left">
                      Pays
                    </th>

                    <th className="px-6 py-4">
                      Cluster
                    </th>

                    <th className="px-6 py-4">
                      Algorithme
                    </th>

                    <th className="px-6 py-4">
                      Distance centre
                    </th>

                  </tr>

                </thead>





                <tbody>


                {
                  countryClusters.map(cc=>(


                    <tr

                      key={cc.id}

                      className="
                        border-t
                        hover:bg-gray-50
                        transition
                      "

                    >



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

                          {getCountryName(cc.country)}

                        </div>


                      </td>







                      <td
                        className="
                          px-6
                          py-4
                          text-center
                        "
                      >

                        <span
                          className={`
                            px-4
                            py-1
                            rounded-full
                            font-semibold
                            ${getClusterStyle(
                              cc.cluster_label
                            )}
                          `}
                        >

                          Cluster {cc.cluster_label}

                        </span>


                      </td>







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

                          {getAlgorithm(
                            cc.cluster_result
                          )}

                        </span>


                      </td>







                      <td
                        className="
                          px-6
                          py-4
                          text-center
                        "
                      >

                        <div
                          className="
                            flex
                            justify-center
                            items-center
                            gap-2
                          "
                        >

                          <Target
                            size={16}
                            className="text-purple-500"
                          />


                          {
                            cc.distance_to_centroid
                            ?
                            cc.distance_to_centroid.toFixed(3)
                            :
                            "-"
                          }


                        </div>


                      </td>






                    </tr>


                  ))
                }


                </tbody>


              </table>


            </div>


          </div>







          {/* Chart */}


          <section
            className="
              bg-white
              rounded-3xl
              shadow-lg
              p-6
            "
          >

            <div
              className="
                flex
                items-center
                gap-3
                mb-5
              "
            >

              <MapPinned
                className="text-indigo-600"
              />


              <h2
                className="
                  text-2xl
                  font-bold
                  text-gray-800
                "
              >
                Répartition des clusters
              </h2>


            </div>



            <ClusterChart
              clusterData={countryClusters}
              getCountryName={getCountryName}
            />


          </section>


        </>

        )

      }



    </div>

  );

};


export default CountryClusters;
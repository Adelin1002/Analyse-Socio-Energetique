import { useAppContext } from "../context/AppContext";
import {
  BrainCircuit,
  Layers,
  Target,
  Settings2,
  Award,
  Sparkles
} from "lucide-react";


const ClusterResults = () => {

  const { clusterResults } = useAppContext();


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

            <BrainCircuit size={38}/>

          </div>



          <div>

            <h1 className="text-4xl font-bold">
              Résultats du Clustering
            </h1>


            <p className="text-purple-100 mt-2">
              Analyse des regroupements de pays selon
              leurs caractéristiques socio-énergétiques.
            </p>


          </div>


        </div>



        <div className="mt-6">

          <span
            className="
              bg-white/20
              px-4
              py-2
              rounded-full
              text-sm
            "
          >

            {clusterResults.length} modèles exécutés

          </span>

        </div>


      </section>





      {/* Empty */}

      {
        clusterResults.length === 0 ?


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

            <Sparkles
              size={45}
              className="
                mx-auto
                text-gray-400
              "
            />


            <p className="mt-4 text-gray-500">
              Aucun résultat de clustering disponible.
            </p>


          </div>

        )


        :



        (

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-6
            "
          >


          {
            clusterResults.map(cr=>(


              <div

                key={cr.id}

                className="
                  bg-white
                  rounded-3xl
                  p-6
                  shadow-md
                  hover:shadow-xl
                  transition
                  duration-300
                  hover:-translate-y-1
                "

              >



                {/* Title */}

                <div
                  className="
                    flex
                    justify-between
                    items-center
                    mb-6
                  "
                >

                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >

                    <div
                      className="
                        bg-purple-100
                        text-purple-600
                        p-3
                        rounded-xl
                      "
                    >

                      <Layers size={25}/>

                    </div>


                    <h2
                      className="
                        text-xl
                        font-bold
                        text-gray-800
                      "
                    >

                      {cr.algorithm}

                    </h2>


                  </div>



                </div>







                {/* Stats */}


                <div
                  className="
                    grid
                    grid-cols-2
                    gap-4
                  "
                >



                  <div
                    className="
                      bg-gray-50
                      rounded-xl
                      p-4
                    "
                  >

                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        text-gray-500
                        text-sm
                      "
                    >

                      <Layers size={16}/>

                      Clusters

                    </div>


                    <p
                      className="
                        text-3xl
                        font-bold
                        text-indigo-600
                        mt-2
                      "
                    >

                      {cr.n_clusters}

                    </p>


                  </div>





                  <div
                    className="
                      bg-green-50
                      rounded-xl
                      p-4
                    "
                  >

                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        text-gray-500
                        text-sm
                      "
                    >

                      <Award size={16}/>

                      Silhouette

                    </div>


                    <p
                      className="
                        text-3xl
                        font-bold
                        text-green-600
                        mt-2
                      "
                    >

                      {Number(cr.silhouette_score).toFixed(3)}

                    </p>


                  </div>



                </div>








                {/* Parameters */}

                <div className="mt-6">


                  <div
                    className="
                      flex
                      items-center
                      gap-2
                      text-gray-700
                      font-semibold
                      mb-3
                    "
                  >

                    <Settings2 size={18}/>

                    Paramètres

                  </div>



                  <div
                    className="
                      bg-gray-100
                      rounded-xl
                      p-4
                      text-sm
                      text-gray-600
                      overflow-auto
                    "
                  >

                    {
                      Object.entries(cr.parameters || {})
                      .map(([key,value])=>(


                        <div
                          key={key}
                          className="
                            flex
                            justify-between
                            py-1
                          "
                        >

                          <span className="font-medium">
                            {key}
                          </span>


                          <span>
                            {String(value)}
                          </span>


                        </div>


                      ))
                    }


                  </div>


                </div>





                {/* Quality indicator */}

                <div
                  className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    text-sm
                  "
                >

                  <Target
                    size={18}
                    className="text-blue-500"
                  />


                  Qualité du modèle :

                  <span
                    className={`
                      font-bold
                      ${
                        cr.silhouette_score >= 0.5
                        ?
                        "text-green-600"
                        :
                        "text-orange-500"
                      }
                    `}
                  >

                    {
                      cr.silhouette_score >= 0.5
                      ?
                      "Bonne"
                      :
                      "À améliorer"
                    }

                  </span>


                </div>



              </div>


            ))
          }



          </div>


        )

      }



    </div>

  );

};


export default ClusterResults;
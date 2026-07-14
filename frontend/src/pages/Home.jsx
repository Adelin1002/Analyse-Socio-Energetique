import { useAppContext } from "../context/AppContext";
import {
  Globe2,
  BarChart3,
  Layers3,
  Network,
  TrendingUp,
} from "lucide-react";

const Home = () => {
  const {
    countries,
    indicators,
    clusterResults,
    countryClusters,
    loading,
  } = useAppContext();

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 animate-pulse text-lg">
          Chargement des données...
        </p>
      </div>
    );

  const stats = [
    {
      title: "Pays analysés",
      value: countries.length,
      icon: Globe2,
      color: "from-blue-500 to-cyan-400",
      description: "Nombre total de pays étudiés",
    },
    {
      title: "Indicateurs",
      value: indicators.length,
      icon: BarChart3,
      color: "from-green-500 to-emerald-400",
      description: "Variables socio-énergétiques utilisées",
    },
    {
      title: "Clusters générés",
      value: clusterResults.length,
      icon: Layers3,
      color: "from-purple-500 to-pink-400",
      description: "Résultats de classification",
    },
    {
      title: "Affectations",
      value: countryClusters.length,
      icon: Network,
      color: "from-orange-500 to-yellow-400",
      description: "Répartition des pays par groupe",
    },
  ];


  return (
    <div className="space-y-8">

      {/* Header */}
      <section className="
        rounded-3xl 
        bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
        p-8 text-white shadow-xl
      ">
        <div className="flex items-center gap-4 mb-4">
          <TrendingUp size={45}/>
          <h1 className="text-4xl font-bold">
            Analyse Socio-Énergétique
          </h1>
        </div>

        <p className="text-blue-100 max-w-3xl text-lg">
          Plateforme d'analyse permettant de regrouper les pays selon
          leurs caractéristiques socio-énergétiques grâce aux techniques
          de clustering et d'intelligence artificielle.
        </p>
      </section>



      {/* Statistics cards */}
      <section className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-4 
        gap-6
      ">

        {stats.map((stat, index)=>{

          const Icon = stat.icon;

          return (
            <div
              key={index}
              className="
                bg-white
                rounded-2xl
                p-6
                shadow-md
                hover:shadow-2xl
                transition-all
                duration-300
                hover:-translate-y-1
              "
            >

              <div
                className={`
                  w-14 h-14 
                  rounded-xl
                  bg-gradient-to-br
                  ${stat.color}
                  flex
                  items-center
                  justify-center
                  text-white
                  mb-5
                `}
              >
                <Icon size={28}/>
              </div>


              <h2 className="text-gray-600 font-medium">
                {stat.title}
              </h2>


              <p className="
                text-4xl 
                font-bold 
                mt-2
                text-gray-900
              ">
                {stat.value}
              </p>


              <p className="
                text-sm 
                text-gray-500 
                mt-3
              ">
                {stat.description}
              </p>

            </div>
          )

        })}

      </section>



      {/* Information section */}

      <section
        className="
          bg-white
          rounded-3xl
          p-8
          shadow-md
        "
      >

        <h2 className="
          text-2xl
          font-bold
          text-gray-800
          mb-4
        ">
          À propos de l'analyse
        </h2>


        <p className="
          text-gray-600
          leading-relaxed
        ">
          Le clustering permet d'identifier des groupes homogènes
          de pays partageant des caractéristiques similaires.
          Cette approche facilite la comparaison des performances
          énergétiques, économiques et sociales afin d'aider à la
          prise de décision stratégique.
        </p>

      </section>


    </div>
  );
};


export default Home;
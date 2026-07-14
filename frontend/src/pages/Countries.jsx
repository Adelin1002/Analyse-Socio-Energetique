import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { createCountry, deleteCountry } from "../api/endpoints";
import CountryForm from "../components/CountryForm";
import {
  Plus,
  X,
  Trash2,
  Globe2,
  MapPin
} from "lucide-react";


const Countries = () => {

  const { countries, fetchAll } = useAppContext();

  const [showForm, setShowForm] = useState(false);


  const handleCreate = async (data) => {
    await createCountry(data);
    fetchAll();
    setShowForm(false);
  };


  const handleDelete = async (id) => {

    if(window.confirm("Supprimer ce pays ?")){
      await deleteCountry(id);
      fetchAll();
    }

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
            <Globe2 size={35}/>
          </div>


          <div>

            <h1 className="text-4xl font-bold">
              Gestion des pays
            </h1>

            <p className="text-blue-100 mt-2">
              Ajoutez et gérez les pays utilisés dans l'analyse socio-énergétique.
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
            {countries.length} pays enregistrés
          </span>

        </div>


      </section>




      {/* Action button */}

      <div className="flex justify-end">


        <button

          onClick={()=>setShowForm(!showForm)}

          className="
            flex
            items-center
            gap-2
            bg-green-600
            hover:bg-green-700
            text-white
            px-5
            py-3
            rounded-xl
            shadow-lg
            transition
          "

        >

          {
            showForm 
            ? 
            <>
              <X size={20}/>
              Annuler
            </>
            :
            <>
              <Plus size={20}/>
              Ajouter un pays
            </>
          }


        </button>


      </div>




      {/* Formulaire */}

      {
        showForm && (

          <div
            className="
              bg-white
              rounded-2xl
              p-6
              shadow-lg
            "
          >

            <CountryForm onSubmit={handleCreate}/>

          </div>

        )
      }





      {/* Country list */}

      {
        countries.length === 0 ?

        (

          <div
            className="
              bg-white
              rounded-2xl
              p-10
              text-center
              shadow
            "
          >

            <Globe2
              className="mx-auto text-gray-400"
              size={45}
            />

            <p className="text-gray-500 mt-4">
              Aucun pays enregistré
            </p>


          </div>

        )


        :

        (

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              lg:grid-cols-3
              gap-6
            "
          >

          {
            countries.map(country=>(

              <div

                key={country.id}

                className="
                  bg-white
                  rounded-2xl
                  p-6
                  shadow-md
                  hover:shadow-xl
                  transition
                  duration-300
                  hover:-translate-y-1
                  flex
                  justify-between
                  items-center
                "

              >


                <div className="flex gap-4 items-center">


                  <div
                    className="
                      bg-blue-100
                      text-blue-600
                      p-3
                      rounded-xl
                    "
                  >

                    <MapPin size={25}/>

                  </div>



                  <div>

                    <h2
                      className="
                        font-bold
                        text-lg
                        text-gray-800
                      "
                    >
                      {country.name}
                    </h2>


                    <span
                      className="
                        inline-block
                        mt-2
                        bg-gray-100
                        text-gray-600
                        text-xs
                        px-3
                        py-1
                        rounded-full
                      "
                    >
                      {country.code}
                    </span>


                  </div>


                </div>





                <button

                  onClick={()=>handleDelete(country.id)}

                  className="
                    p-3
                    rounded-xl
                    text-red-500
                    hover:bg-red-50
                    transition
                  "

                  title="Supprimer"

                >

                  <Trash2 size={20}/>

                </button>



              </div>

            ))
          }


          </div>

        )
      }



    </div>

  );

};


export default Countries;